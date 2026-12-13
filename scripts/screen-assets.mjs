// The registry writes text files. Keep the original image bytes in public/
// so browsers can cache thumbnails and defer full-size photos until export.
import { execFileSync } from "node:child_process"
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { media } from "../components/lab/screens/install.ts"

mkdirSync("public/screen-assets", { recursive: true })
for (const [name, files] of Object.entries(media)) {
  if (!files.length) continue
  const dir = mkdtempSync(join(tmpdir(), "brijr-art-"))
  try {
    for (const file of files) {
      const folder =
        /-(light|dark)\.webp$/.test(file)
          ? "screens"
          : "art"
      copyFileSync(join("public/lab", folder, file), join(dir, file))
    }
    execFileSync(
      "tar",
      [
        "-cf",
        resolve("public/screen-assets", name + ".tar"),
        "-C",
        dir,
        ...files,
      ],
      {
        env: { ...process.env, COPYFILE_DISABLE: "1" },
      }
    )
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
