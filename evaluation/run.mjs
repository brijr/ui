import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { basename, join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { spawnSync } from "node:child_process"
import { withRegistry } from "../scripts/registry-host.mjs"
import { measure } from "./measure.mjs"

const [input, destination] = process.argv.slice(2)
assert(input && destination, "Usage: bun run test:agents <input> <new-output>")
const output = resolve(destination)
const briefs = readFileSync(new URL("./briefs.json", import.meta.url), "utf8")
const ids = Object.keys(JSON.parse(briefs))
const hash = (text) => createHash("sha256").update(text).digest("hex")
const replay = input === "--replay"
const sources = ids.map((id) => [
  id,
  readFileSync(
    replay
      ? new URL("./fixtures/" + id + ".tsx.txt", import.meta.url)
      : join(input, id, "App.tsx"),
    "utf8"
  ),
])
mkdirSync(resolve(output, ".."), { recursive: true })
mkdirSync(output)
const save = (name, value) =>
  writeFileSync(
    join(output, name + ".json"),
    JSON.stringify(value, null, 2) + "\n"
  )

await withRegistry(
  "vite",
  async ({ cwd, write, read, run, cli, names, site }) => {
    run(cli, "add", ...names.map((n) => "@brijr/" + n), "-y", "-o")
    for (const [id, source] of sources) write("src/" + id + ".tsx", source)
    write(
      "index.html",
      '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Composition trial</title></head><body><div id="app"></div><script type="module" src="/src/main.tsx"></script></body></html>'
    )
    write(
      "src/main.tsx",
      `import "./index.css"
import {createRoot} from "react-dom/client"
const apps = { ${ids.map((id) => id + ':()=>import("./' + id + '")').join(",")} }
const load = apps[location.search.slice(1) as keyof typeof apps]
if (load) load().then(({default:App})=>createRoot(document.getElementById("app")!).render(<App/>))`
    )

    function diagnostics(tool, ...args) {
      const result = spawnSync(join(cwd, "node_modules/.bin", tool), args, {
        cwd,
        encoding: "utf8",
      })
      if (
        result.error ||
        ![0, 1, 2].includes(result.status) ||
        (result.status && !result.stdout)
      )
        throw result.error ?? Error(tool + " " + result.stderr)
      return result.stdout
    }
    const types = diagnostics("tsc", "--noEmit", "--pretty", "false")
    const lint = JSON.parse(
      diagnostics(
        "eslint",
        "--config",
        "src/eslint.config.mjs",
        "-f",
        "json",
        ...ids.map((id) => "src/" + id + ".tsx")
      )
    )
    assert.equal(lint.length, ids.length)
    const files = Object.fromEntries(
      sources.map(([id, source]) => {
        const file = lint.find((l) => basename(l.filePath) === id + ".tsx")
        return [id, { sha256: hash(source), lint: file.messages }]
      })
    )
    save("diagnostics", { types, files })
    // Use the installed Vite, including its own Tailwind resolution and alias.
    // Serve separate entry points so one broken import cannot stop all flows.
    const root = process.cwd()
    const { createServer } = await import(
      pathToFileURL(join(cwd, "node_modules/vite/dist/node/index.js"))
    )
    process.chdir(cwd)
    try {
      const server = await createServer({
        server: { host: "127.0.0.1", port: 0, hmr: false },
        logLevel: "error",
      })
      try {
        await server.listen()
        const url = "http://127.0.0.1:" + server.httpServer.address().port
        const result = await measure(url, output, ids)
        save("report", result)
        const summary = {
          site,
          briefs: hash(briefs),
          browser: result.browser,
          dependencies: hash(read("bun.lock")),
          kit: hash(
            read("src/index.css") +
              names
                .sort()
                .map((n) => read("src/components/ui/" + n + ".tsx"))
                .join("")
          ),
          typeErrors: (types.match(/error TS/g) || []).length,
          tasks: {},
        }
        for (const id of ids) {
          const runs = result.runs.filter((r) => r.key.startsWith(id + "-"))
          const steps = runs.flatMap((r) => Object.values(r.steps))
          const task = {
            sha256: files[id].sha256,
            lint: files[id].lint.length,
            completed: runs.filter((r) => !r.errors.length).length,
            states: steps.length,
            failures: steps.flatMap((s) => s.failures).length,
            axeNodes: steps.flatMap((s) => s.axe.flatMap((a) => a.nodes))
              .length,
            review: steps.flatMap((s) => s.review).length,
          }
          summary.tasks[id] = task
          if (
            task.completed !== 4 ||
            task.failures ||
            task.axeNodes ||
            task.lint
          )
            process.exitCode = 1
        }
        if (types) process.exitCode = 1
        save("summary", summary)
        if (replay) {
          const expected = JSON.parse(
            readFileSync(new URL("./baseline.json", import.meta.url), "utf8")
          )
          for (const id of ids) {
            assert.equal(
              summary.tasks[id].states,
              expected.tasks[id].states,
              "Incomplete replay for " + id
            )
          }
        }
        console.log("Type errors", summary.typeErrors)
        console.table(
          Object.entries(summary.tasks).map(
            ([task, { sha256, ...counts }]) => ({
              task,
              hash: sha256.slice(0, 8),
              ...counts,
            })
          )
        )
        console.log(output)
      } finally {
        await server.close()
      }
    } finally {
      process.chdir(root)
    }
  }
)
