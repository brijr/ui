import { checkScreens } from "./check-screens.mjs"
import { chromium, expect } from "@playwright/test"
import { createServer } from "node:net"
import { setTimeout as pause } from "node:timers/promises"
import { spawn, execFileSync } from "node:child_process"
import { mkdirSync, readFileSync, existsSync } from "node:fs"
import { resolve, join } from "node:path"
import assert from "node:assert/strict"

import { withRegistry } from "./registry-host.mjs"

await withRegistry(process.argv[2] || "next", async (registry) => {
  const { cwd, next, host, write, run, cli, site, prefix, ui, index, names } =
    registry
  // Check dependency closure before adding the rest could hide a missing item.
  run("bun", "run", "tsc", "--noEmit")
  // Synchronous CLI installs can outlast the server's keep-alive timeout
  // while Node cannot process socket events. Close before blocking again.
  const manifest = await (
    await fetch(site + "/composition.json", { headers: { connection: "close" } })
  ).json()
  const screens = manifest.recipes.filter((r) => r.kind === "screen")
  assert.equal(
    screens.length,
    index.items.filter((i) => i.type === "registry:block").length
  )
  assert(screens.length)
  run(cli, "add", ...screens.map((s) => s.item), "-y", "-o")
  for (const { name, assets } of screens) {
    assert(
      existsSync(join(cwd, prefix + "components/screens/" + name + ".tsx")),
      name
    )
    if (!assets) continue
    mkdirSync(join(cwd, assets.directory), { recursive: true })
    const archive = await fetch(site + new URL(assets.bundle).pathname)
    assert(archive.ok, name)
    const data = Buffer.from(await archive.arrayBuffer())
    const entries = execFileSync("tar", ["-tf", "-"], {
      input: data,
      encoding: "utf8",
    })
      .trim()
      .split("\n")
    assert.deepEqual(entries, assets.files)
    execFileSync("tar", ["-xk", "-C", assets.directory], { cwd, input: data })
    for (const file of entries) {
      const folder =
        file.endsWith("-light.webp") || file.endsWith("-dark.webp")
          ? "screens"
          : "art"
      assert(
        readFileSync(join(cwd, assets.directory, file)).equals(
          readFileSync(join("public/lab", folder, file))
        ),
        file
      )
    }
  }
  run("bun", "run", "tsc", "--noEmit")
  run(cli, "add", ...names.map((n) => "@brijr/" + n), "-y", "-o")
  for (const name of names)
    assert(existsSync(join(cwd, ui + name + ".tsx")), name)
  run("bun", "run", "tsc", "--noEmit")
  const demo = `"use client"
import {Button} from "@/components/ui/button"
import {Dialog,DialogContent,DialogTrigger,DialogTitle} from "@/components/ui/dialog"
import {useState,useEffect} from "react"
${screens.map((s, i) => "import View" + i + ' from "' + s.module + '"').join("\n")}
const views: Record<string, React.ComponentType> = {${screens.map((s, i) => JSON.stringify(s.name) + ":View" + i).join(",")}}
export default function Demo(){
  const [screen,setScreen] = useState("")
  useEffect(()=>setScreen(new URLSearchParams(location.search).get("screen") ?? ""),[])
  const View = views[screen]
  if (View) return <View/>
  return <Dialog>
    <DialogTrigger render={<Button/>}>Edit</DialogTrigger>
    <DialogContent><DialogTitle>Account</DialogTitle></DialogContent>
  </Dialog>
}`
  if (next) {
    write(
      "app/layout.tsx",
      'import "./globals.css"; export default function Layout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}'
    )
    write("app/page.tsx", demo)
    run("bun", "run", "next", "build", "--webpack")
  } else {
    write(
      "index.html",
      '<html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main id="app"></main><script type="module" src="/src/main.tsx"></script></body></html>'
    )
    write(
      "src/main.tsx",
      'import "./index.css";import {createRoot} from "react-dom/client";import Demo from "./demo";createRoot(document.getElementById("app")!).render(<Demo/>)'
    )
    write("src/demo.tsx", demo)
    run("bun", "run", "vite", "build")
  }

  const free = createServer().listen(0, "127.0.0.1")
  await new Promise((resolve) => free.once("listening", resolve))
  const port = String(free.address().port)
  await new Promise((resolve) => free.close(resolve))
  const url = "http://127.0.0.1:" + port
  const server = spawn(
    resolve(cwd, "node_modules/.bin/" + host),
    next
      ? ["start", "-H", "127.0.0.1", "-p", port]
      : ["preview", "--host", "127.0.0.1", "--strictPort", "--port", port],
    { cwd, stdio: "inherit" }
  )
  try {
    for (let i = 0; i < 100; i++) {
      if (server.exitCode !== null) throw Error("preview exited")
      if (
        await fetch(url).then(
          (r) => r.ok,
          () => false
        )
      )
        break
      await pause(100)
    }
    const browser = await chromium.launch()
    try {
      const page = await browser.newPage()
      const errors = []
      page.on("pageerror", (e) => errors.push(e.message))
      await page.goto(url)
      const trigger = page.getByRole("button", { name: "Edit" })
      await expect(trigger).toHaveCSS("display", "inline-flex")
      await expect(trigger).toHaveCSS("min-height", "36px")
      await expect(trigger).not.toHaveCSS(
        "background-color",
        "rgba(0, 0, 0, 0)"
      )
      await trigger.click()
      const dialog = page.getByRole("dialog", { name: "Account" })
      await expect(dialog).toBeVisible()
      await page.keyboard.press("Escape")
      await expect(dialog).toBeHidden()
      await expect(trigger).toBeFocused()
      await checkScreens(page, url, screens)
      assert.deepEqual(errors, [])
    } finally {
      await browser.close()
    }
  } finally {
    server.kill()
  }
  console.log(
    host,
    names.length,
    "components installed and type-checked. Production interaction passed."
  )
  if (next) {
    // Host integrations are separate from the kit's registry dependencies.
    run("bun", "add", "react-markdown", "remark-gfm", "next-themes")
    mkdirSync(join(cwd, "samples"))
    let count = 0
    for (const { name, snippets } of manifest.components) {
      const response = await fetch(
        new URL(snippets).pathname.replace(/^\//, site + "/")
      )
      const list = await response.json()
      // A page that fills the window, like chat, has no specimens to copy.
      if (!list.length) continue
      assert.equal(list[0].title, "Example")
      for (const [i, s] of list.entries()) {
        assert(s.parts.length && s.parts.every((n) => names.includes(n)), name)
        assert(
          !s.code.includes('from "../') &&
            !s.code.includes("@/components/lab/"),
          name
        )
        write("samples/" + name + "-" + i + ".tsx", s.code)
        count++
      }
    }
    run("bun", "run", "tsc", "--noEmit")
    console.log(count, "standalone samples type-checked")
  }
})
