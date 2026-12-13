// Keep the installation contract consumable by the build script without Next.
const archive = [
  "lake",
  "dusk",
  "hudson",
  "ice",
  "thistle",
  "valley-dark",
  "sky-light",
].flatMap((id) => [id + ".jpg", id + "-small.webp"])

export const media = {
  agent: ["dusk.jpg"],
  article: ["dusk.jpg", "ice.jpg"],
  docs: [],
  files: archive,
  issues: ["avatar-tower.jpg", "avatar-sun.jpg", "avatar-bird.jpg"],
  kit: [
    "lake-print.webp",
    "dusk-print.webp",
    "ice-print.webp",
    ...["photos", "issues", "docs"].flatMap((id) =>
      ["light", "dark"].map((theme) => id + "-" + theme + ".webp")
    ),
  ],
  photos: [
    ...archive,
    ...["beach", "salt", "dolomite"].flatMap((id) => [
      id + ".webp",
      id + "-proof.webp",
      id + "-small.webp",
    ]),
  ],
  product: ["dusk.jpg", "lake.jpg", "ice.jpg"],
  records: [],
  settings: ["sky-light.jpg"],
}

export function screenInstall(name: keyof typeof media) {
  const item = "@brijr/screen-" + name
  const assets = media[name]
  const directory = "public/brijr/" + name
  const url = "https://ui.bridger.to"
  const bundle = assets.length ? url + "/screen-assets/" + name + ".tar" : null
  const add = "npx shadcn@latest add " + item
  const artwork =
    bundle &&
    `mkdir -p ${directory} &&
curl -fsS ${bundle} |
  tar -xk -C ${directory}`
  return {
    item,
    registry: url + "/r/screen-" + name + ".json",
    command: artwork ? add + " &&\n" + artwork : add,
    assets: bundle
      ? { bundle, directory, files: assets, command: artwork }
      : null,
    module: "@/components/screens/" + name,
  }
}
