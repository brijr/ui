import { readFile } from "node:fs/promises"
import path from "node:path"

import { exampleGroups } from "@/components/lab/examples"
import { highlight } from "@/components/lab/highlight"
import { screens } from "@/components/lab/screens/catalog"

export const dynamic = "force-static"
export const dynamicParams = false

const examples = exampleGroups.flatMap(({ columns }) => columns.flat())
const files = new Map<string, string>([
  ...screens.map(
    ({ name }) => [`screens-${name}`, `screens/${name}.tsx`] as const
  ),
  ...examples.map(
    ({ name }) => [`examples-${name}`, `examples/${name}.tsx`] as const
  ),
])

export function generateStaticParams() {
  return Array.from(files.keys(), (name) => ({ name }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const file = files.get((await params).name)
  if (!file) return new Response(null, { status: 404 })
  const code = await readFile(
    path.join(process.cwd(), "components/lab", file),
    "utf8"
  )
  return new Response(highlight(code, "tsx"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
