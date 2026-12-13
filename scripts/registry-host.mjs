import { execFileSync } from "node:child_process"
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  rmSync,
  existsSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { resolve, join } from "node:path"
import assert from "node:assert/strict"

const site = process.env.TEST_BASE_URL || "https://ui.bridger.to"
const cli = resolve("node_modules/.bin/shadcn")
export async function withRegistry(host, check) {
  assert(["next", "vite"].includes(host))
  const next = host === "next"
  const cwd = mkdtempSync(join(tmpdir(), "brijr-" + host + "-"))
  console.log(cwd)
  const write = (file, body) => writeFileSync(join(cwd, file), body)
  const read = (file) => readFileSync(join(cwd, file), "utf8")
  const run = (file, ...args) =>
    execFileSync(file, args, {
      cwd,
      stdio: "inherit",
      env: { ...process.env, CI: "1", NEXT_TELEMETRY_DISABLED: "1" },
    })
  try {
    const css = next ? "app/globals.css" : "src/index.css"
    mkdirSync(join(cwd, next ? "app" : "src"))
    const deps = JSON.parse(readFileSync("package.json", "utf8"))
    const pick = (keys) =>
      Object.fromEntries(
        keys.map((n) => [n, deps.dependencies[n] || deps.devDependencies[n]])
      )
    write(
      "package.json",
      JSON.stringify({
        name: "registry-check",
        private: true,
        type: "module",
        dependencies: pick(["react", "react-dom", ...(next ? ["next"] : [])]),
        devDependencies: {
          ...pick([
            "@types/node",
            "@types/react",
            "@types/react-dom",
            "typescript",
            "tailwindcss",
            "@tailwindcss/postcss",
          ]),
          ...(!next ? { vite: "^7" } : {}),
        },
      })
    )
    write(
      "tsconfig.json",
      JSON.stringify({
        compilerOptions: {
          target: "ES2022",
          lib: ["DOM", "DOM.Iterable", "ES2022"],
          module: "esnext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
          skipLibCheck: true,
          strict: true,
          esModuleInterop: true,
          noEmit: true,
          paths: { "@/*": [next ? "./*" : "./src/*"] },
        },
        include: ["**/*.ts", "**/*.tsx"],
        exclude: ["node_modules"],
      })
    )
    write(
      "postcss.config.mjs",
      'export default {plugins:{"@tailwindcss/postcss":{}}}'
    )
    write(css, '@import "tailwindcss";\n')
    if (next) write("next.config.mjs", "export default {}")
    else
      write(
        "vite.config.ts",
        'import { resolve } from "node:path"; export default {resolve:{alias:{"@":resolve("src")}}}'
      )
    run("bun", "install")
    run(cli, "init", site + "/r/base.json", "-y", "--no-reinstall")
    const config = JSON.parse(read("components.json"))
    assert.equal(
      config.registries["@brijr"],
      "https://ui.bridger.to/r/{name}.json"
    )
    config.registries["@brijr"] = site + "/r/{name}.json"
    write("components.json", JSON.stringify(config))
    const index = await (
      await fetch(site + "/r/registry.json", { headers: { connection: "close" } })
    ).json()
    const names = index.items
      .filter((i) => i.type === "registry:ui")
      .map((i) => i.name)
    run(cli, "add", "@brijr/dialog", "@brijr/number-input", "-y")
    const prefix = next ? "" : "src/"
    const ui = prefix + "components/ui/"
    assert(existsSync(join(cwd, prefix + "eslint.config.mjs")))
    assert(read(css).includes("--duration-layout:"))
    // The layer import is a documented manual step in a new app.
    write(css, '@import "@ui-sdk/core/layer.css";\n' + read(css))
    await check({
      cwd,
      next,
      host,
      write,
      read,
      run,
      cli,
      site,
      prefix,
      ui,
      index,
      names,
    })
  } finally {
    rmSync(cwd, { recursive: true, force: true })
  }
}
