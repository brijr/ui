import { readFile } from "node:fs/promises"
import path from "node:path"
import { screens } from "@/components/lab/screens/catalog"

export function readScreenSource(name: (typeof screens)[number]["name"]) {
  return readFile(
    path.join(process.cwd(), "components/lab/screens", name + ".tsx"),
    "utf8"
  )
}
