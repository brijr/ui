"use client"

import * as React from "react"
import {
  ApertureIcon,
  InfoIcon,
  ArrowDownToLineIcon,
  ArrowUpFromLineIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RotateCwIcon,
  StarIcon,
  Undo2Icon,
  Redo2Icon,
  SlidersHorizontalIcon,
  ScanLineIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { ThemedImage } from "@/components/ui/themed-image"
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { AutoHeight } from "@/components/ui/auto-height"

const initial = {
  Exposure: 0,
  Contrast: 0,
  Saturation: 0,
  Warmth: 0,
  turns: 0,
  crop: "Full",
}
type Edit = typeof initial
const adjustments = ["Exposure", "Contrast", "Saturation", "Warmth"] as const
type Photo = {
  src: string
  thumbnail: string
  original?: { url: string; width: number; height: number }
  name: string
  album: string
  star: boolean
  history: Edit[]
  index: number
}

function photo(name: string, src: string, star = false): Photo {
  const album = src.startsWith("blob:")
    ? "Imports"
    : src.endsWith(".webp")
      ? "Field notes"
      : "Print archive"
  const thumbnail = src.startsWith("blob:")
    ? src
    : src.replace(/\.(jpg|webp)$/, "-small.webp")
  return { src, thumbnail, name, album, star, history: [initial], index: 0 }
}

// Match the proof to the editor's maximum working size. Only export needs
// the full photograph. Imports stay in the browser and use their own pixels.
function photograph(
  name: string,
  file: string,
  height: number,
  star = false
): Photo {
  const url = "/lab/art/" + file
  return {
    ...photo(name, url + ".webp", star),
    src: url + "-proof.webp",
    original: { url: url + ".webp", width: 2560, height },
  }
}

// Originals by Bridger Tower, alongside plates from the print archive.
const library = [
  photograph("Salt Flats", "salt", 1707, true),
  photograph("Dolomites", "dolomite", 1707),
  photograph("Oceanside", "beach", 1713, true),
  ...[
    "lake",
    "dusk",
    "hudson",
    "ice",
    "thistle",
    "valley-dark",
    "sky-light",
  ].map((file) =>
    photo(
      file[0].toUpperCase() + file.slice(1).split("-")[0],
      "/lab/art/" + file + ".jpg"
    )
  ),
]

function dimensions(image: { width: number; height: number }, edit: Edit) {
  const portrait = edit.turns % 2
  const w = portrait ? image.height : image.width
  const h = portrait ? image.width : image.height
  const ratio =
    edit.crop === "1:1"
      ? 1
      : edit.crop === "4:5"
        ? 4 / 5
        : edit.crop === "16:9"
          ? 16 / 9
          : w / h
  return [
    Math.max(1, Math.round(Math.min(w, h * ratio))),
    Math.max(1, Math.round(Math.min(h, w / ratio))),
  ]
}

// Use the same pixel pipeline for preview and export, including in browsers
// without canvas filters. Only the preview limits the number of pixels.
function develop(
  canvas: HTMLCanvasElement,
  image: ImageBitmap,
  edit: Edit,
  limit = Infinity
) {
  const [w, h] = dimensions(image, edit)
  const scale = Math.min(1, limit / Math.max(w, h))
  canvas.width = Math.max(1, Math.round(w * scale))
  canvas.height = Math.max(1, Math.round(h * scale))
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) throw new Error("Canvas unavailable")
  ctx.translate(canvas.width / 2, canvas.height / 2)
  ctx.rotate((edit.turns * Math.PI) / 2)
  ctx.scale(scale, scale)
  ctx.drawImage(image, -image.width / 2, -image.height / 2)
  const bins = new Uint32Array(96)
  // Rotation and crop alone need no pixel edits. Sample a small copy for
  // the histogram instead of reading the full canvas back to the CPU.
  if (!edit.Exposure && !edit.Contrast && !edit.Saturation && !edit.Warmth) {
    if (limit === Infinity) return bins
    const sample = document.createElement("canvas")
    sample.width = 192
    sample.height = 128
    const context = sample.getContext("2d")
    if (!context) return bins
    context.drawImage(canvas, 0, 0, sample.width, sample.height)
    const data = context.getImageData(0, 0, sample.width, sample.height).data
    for (let i = 0; i < data.length; i += 4) bins[brightness(data, i)]++
    return bins
  }
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = pixels.data
  const gain = 2 ** (edit.Exposure / 50)
  const contrast = 1 + edit.Contrast / 100
  const saturation = 1 + edit.Saturation / 100
  const warmth = edit.Warmth * 0.55
  const k = saturation * gain * contrast
  for (let i = 0; i < data.length; i += 4) {
    const luma = data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722
    const base = ((1 - saturation) * luma * gain - 128) * contrast + 128
    data[i] = data[i] * k + base + warmth
    data[i + 1] = data[i + 1] * k + base
    data[i + 2] = data[i + 2] * k + base - warmth
    if (limit !== Infinity && i % 16 === 0) bins[brightness(data, i)]++
  }
  ctx.putImageData(pixels, 0, 0)
  return bins
}

function brightness(data: Uint8ClampedArray, i: number) {
  return Math.floor(
    ((data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722) * 96) /
      256
  )
}

async function bitmapFrom(url: string, signal?: AbortSignal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error("Image unavailable")
  return createImageBitmap(await response.blob())
}

function useProof({
  original,
  adjusting,
  source,
  edit,
  compare,
  name,
}: {
  original?: Photo["original"]
  adjusting: boolean
  source: string
  edit: Edit
  compare: boolean
  name: string
}) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const previous = React.useRef<HTMLCanvasElement>(null)
  const histogram = React.useRef<SVGPathElement>(null)
  const last = React.useRef("")
  const cache = React.useRef(new Map<string, ImageBitmap>())
  const [image, setImage] = React.useState<{
    src: string
    bitmap: ImageBitmap
  }>()
  const [exportError, setExportError] = React.useState("")
  const [failed, setFailed] = React.useState("")
  const [retry, setRetry] = React.useState(0)
  const retryButton = React.useRef<HTMLButtonElement>(null)
  function reload() {
    if (retryButton.current === document.activeElement)
      canvas.current?.focus({ preventScroll: true })
    setFailed("")
    setRetry((n) => n + 1)
  }
  React.useEffect(() => {
    if (failed !== source) return
    window.addEventListener("online", reload)
    return () => window.removeEventListener("online", reload)
  }, [failed, source])
  const ready = image?.src === source ? image.bitmap : undefined
  React.useEffect(() => {
    const recent = cache.current
    return () => {
      recent.forEach((bitmap) => bitmap.close())
      recent.clear()
    }
  }, [])
  React.useEffect(() => {
    // Decode before painting. Reading a newly drawn HTML image for the
    // histogram can force a full synchronous decode on the drawing thread.
    const controller = new AbortController()
    const { signal } = controller
    const recent = cache.current
    async function load() {
      let bitmap = recent.get(source)
      if (!bitmap) {
        bitmap = await bitmapFrom(source, signal)
        if (signal.aborted) {
          bitmap.close()
          return
        }
      }
      // Keep a comparison pair within a ten-megapixel budget. A larger
      // original has the cache to itself until the next selection.
      recent.delete(source)
      let pixels = bitmap.width * bitmap.height
      let retained = false
      for (const [key, other] of [...recent].reverse()) {
        pixels += other.width * other.height
        if (pixels > 10_000_000 || retained) {
          other.close()
          recent.delete(key)
        } else retained = true
      }
      recent.set(source, bitmap)
      setImage({ src: source, bitmap })
      setFailed("")
    }
    load().catch(() => {
      if (!signal.aborted) setFailed(source)
    })
    return () => controller.abort()
  }, [source, retry])
  const display = compare ? initial : edit
  React.useLayoutEffect(() => {
    const sheet = canvas.current
    if (!ready || !sheet) return
    const next =
      source + "|" + display.turns + "|" + display.crop + "|" + compare
    const changed = last.current !== next
    const frame = requestAnimationFrame(() => {
      // Preserve the last painted proof while the next source decodes. Only
      // crossfade discrete edits. Sliders follow the pointer directly.
      const overlay = previous.current
      if (changed && overlay && last.current) {
        overlay.width = sheet.width
        overlay.height = sheet.height
        overlay.getContext("2d")?.drawImage(sheet, 0, 0)
        overlay.getAnimations().forEach((animation) => animation.cancel())
        const style = getComputedStyle(sheet)
        const time = style.getPropertyValue("--duration-state").trim()
        overlay.animate(
          { opacity: [1, 0] },
          {
            duration: parseFloat(time) * (time.endsWith("ms") ? 1 : 1000) || 0,
            easing: style.getPropertyValue("--easing-state").trim() || "linear",
          }
        )
      }
      // Limit work while dragging, then refine once after commit.
      const size =
        Math.max(sheet.clientWidth, sheet.clientHeight) *
        window.devicePixelRatio
      const bins = develop(
        sheet,
        ready,
        display,
        adjusting ? 560 : Math.min(1200, Math.max(size, 640))
      )
      const peak = Math.max(...bins, 1)
      histogram.current?.setAttribute(
        "d",
        "M0 48 " +
          Array.from(
            bins,
            (n, x) => "L" + x + " " + (48 - 46 * Math.sqrt(n / peak))
          ).join(" ") +
          " L96 48Z"
      )
      last.current = next
    })
    return () => cancelAnimationFrame(frame)
  }, [ready, display, compare, source, adjusting])
  async function download() {
    if (!ready) return
    setExportError("")
    let full: ImageBitmap | undefined
    try {
      const result = document.createElement("canvas")
      if (original) full = await bitmapFrom(original.url)
      develop(result, full ?? ready, edit)
      const blob = await new Promise<Blob | null>((done) =>
        result.toBlob(done, "image/jpeg", 0.95)
      )
      if (!blob) throw new Error()
      const a = document.createElement("a")
      a.href = URL.createObjectURL(blob)
      a.download = name.replace(/\.[^.]+$/, "") + "-edit.jpg"
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 30000)
    } catch {
      setExportError(source)
    } finally {
      full?.close()
    }
  }
  return {
    preview: (
      <div className="relative flex aspect-3/2 max-h-60 min-h-48 min-w-0 items-center justify-center overflow-hidden bg-muted md:aspect-auto md:max-h-none md:flex-1">
        <canvas
          ref={canvas}
          tabIndex={-1}
          className="absolute inset-0 size-full object-contain p-2 sm:p-6"
          role="img"
          aria-label={name + (compare ? ", original" : ", edited")}
        />
        <canvas
          ref={previous}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full bg-muted object-contain p-2 opacity-0 sm:p-6"
        />
        {ready && exportError === source && (
          <span
            role="alert"
            className="absolute bottom-2 rounded-md bg-background px-3 py-2 text-xs"
          >
            Couldn’t save the JPEG. Try exporting again.
          </span>
        )}
        {!ready && failed !== source && (
          <span
            role="status"
            className="relative rounded-md bg-background px-3 py-2 text-xs"
          >
            Loading image…
          </span>
        )}
        {failed === source && (
          <div
            role="alert"
            className="relative flex flex-col items-center gap-3 bg-background p-4"
          >
            Couldn’t process this image.
            <Button
              size="sm"
              variant="outline"
              ref={retryButton}
              onClick={reload}
            >
              Try again
            </Button>
          </div>
        )}
      </div>
    ),
    histogram: (
      <svg
        viewBox="0 0 96 48"
        preserveAspectRatio="none"
        className="h-18 w-full border-b"
        role="img"
        aria-label="Distribution of image brightness"
      >
        {[24, 48, 72].map((x) => (
          <path
            key={x}
            d={"M" + x + " 0v48"}
            className="stroke-border"
            strokeWidth=".4"
            strokeDasharray="1 2"
          />
        ))}
        <path ref={histogram} className="fill-muted-foreground" />
      </svg>
    ),
    pixels: ready
      ? dimensions(original ?? ready, display).join(" × ") + " px"
      : "…",
    save: (
      <Button size="sm" disabled={!ready} onClick={download}>
        <ArrowDownToLineIcon data-icon="inline-start" />
        Export JPEG
      </Button>
    ),
  }
}

function Details({
  photo,
  save,
}: {
  photo: Photo
  save: (name: string, album: string) => void
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="icon-sm" variant="ghost" aria-label="Photo details" />
        }
      >
        <InfoIcon />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Photo details</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form
            id="photo-info"
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              save(
                String(data.get("name")).trim(),
                String(data.get("album")).trim()
              )
              setOpen(false)
            }}
          >
            <label className="grid gap-2 text-sm">
              Photo name
              <Input
                name="name"
                defaultValue={photo.name}
                required
                pattern=".*\S.*"
                maxLength={120}
              />
            </label>
            <label className="grid gap-2 text-sm">
              Album
              <Input
                name="album"
                defaultValue={photo.album}
                required
                pattern=".*\S.*"
                maxLength={50}
              />
            </label>
            <p className="text-sm text-muted-foreground">
              Enter a new album name to create it. Your original file stays
              untouched.
            </p>
          </form>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button type="submit" form="photo-info">
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function Photos() {
  const [browsing, browse] = React.useState(false)
  const [photos, setPhotos] = React.useState(library)
  const [selected, setSelected] = React.useState(library[0].src)
  const [filter, setFilter] = React.useState("All")
  const [album, setAlbum] = React.useState("")
  const albums = [...new Set(photos.map((p) => p.album))].sort()
  const [query, setQuery] = React.useState("")
  const [compare, setCompare] = React.useState(false)
  const [draft, setDraft] = React.useState<Edit | null>(null)
  const [importing, setImporting] = React.useState(false)
  const [problem, setProblem] = React.useState("")
  const importButton = React.useRef<HTMLButtonElement>(null)
  const selectionVersion = React.useRef(0)
  const picker = React.useRef<HTMLInputElement>(null)
  const urls = React.useRef(new Set<string>())
  React.useEffect(() => {
    const owned = urls.current
    return () => {
      owned.forEach((url) => URL.revokeObjectURL(url))
      owned.clear()
    }
  }, [])
  const visible = photos.filter(
    (p) =>
      (!album || p.album === album) &&
      (filter === "All" || p.star) &&
      p.name.toLowerCase().includes(query.toLowerCase().trim())
  )
  const current =
    visible.find((p) => p.src === selected) ??
    visible[0] ??
    photos.find((p) => p.src === selected)!
  const index = visible.indexOf(current)
  const rail = React.useRef<HTMLDivElement>(null)
  // Keep text entered in the server HTML before this screen hydrated.
  React.useLayoutEffect(() => {
    const field = rail.current?.querySelector<HTMLInputElement>(
      'input[type="search"]'
    )
    if (field?.value) setQuery(field.value)
  }, [])
  React.useLayoutEffect(() => {
    const strip = rail.current
    if (!strip?.clientWidth) return
    const active = strip.querySelector<HTMLElement>(
      "button[aria-pressed=true][aria-label]"
    )
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [current.src, index])
  function desktopSearch() {
    return matchMedia("(min-width: 48rem)").matches
      ? rail.current?.querySelector<HTMLInputElement>("input[type=search]")
      : null
  }
  React.useEffect(() => {
    if (!browsing) return
    const desktop = matchMedia("(min-width: 48rem)")
    function moveLibrary() {
      if (desktop.matches) browse(false)
    }
    moveLibrary()
    desktop.addEventListener("change", moveLibrary)
    return () => desktop.removeEventListener("change", moveLibrary)
  }, [browsing])
  const edit = draft ?? current.history[current.index]
  const proof = useProof({
    source: current.src,
    original: current.original,
    adjusting: draft !== null,
    edit,
    compare,
    name: current.name,
  })
  function update(patch: Partial<Photo>) {
    setPhotos((rows) =>
      rows.map((row) => (row === current ? { ...row, ...patch } : row))
    )
  }
  function change(next: Edit) {
    setDraft(null)
    setCompare(false)
    const history = [
      ...current.history.slice(0, current.index + 1),
      next,
    ].slice(-50)
    update({ history, index: history.length - 1 })
  }
  function historyStep(step: number) {
    const index = current.index + step
    if (!current.history[index]) return
    setDraft(null)
    setCompare(false)
    update({ index })
  }
  function choose(p: Photo) {
    selectionVersion.current++
    setSelected(p.src)
    setCompare(false)
    setDraft(null)
  }
  function step(n: number) {
    if (visible.length)
      choose(
        visible[index < 0 ? 0 : (index + n + visible.length) % visible.length]
      )
  }
  async function add(files: File[]) {
    if (!files.length || importing) return
    setProblem("")
    setImporting(true)
    const version = selectionVersion.current
    const added: Photo[] = []
    for (const file of files) {
      if (!picker.current) return
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) continue
      let url: string | undefined
      try {
        url = URL.createObjectURL(file)
        urls.current.add(url)
        const img = new Image()
        img.src = url
        await img.decode()
        if (!urls.current.has(url)) return
        if (img.naturalHeight * img.naturalWidth > 32000000) throw new Error()
        added.push(photo(file.name, url))
      } catch {
        if (url) {
          URL.revokeObjectURL(url)
          urls.current.delete(url)
        }
      }
    }
    setImporting(false)
    setProblem(
      added.length === files.length
        ? ""
        : "Some files were skipped. Choose JPEG, PNG or WebP up to 32 megapixels."
    )
    if (added.length) {
      setPhotos((rows) => [...added, ...rows])
      // A slow import must not pull the editor away from a later choice.
      if (version !== selectionVersion.current) return
      choose(added[0])
      setQuery("")
      setAlbum("")
      setFilter("All")
    }
  }
  const collection = (
    <aside
      aria-label="Library"
      className="flex min-w-0 flex-col gap-3 p-4 md:border-b lg:w-56 lg:shrink-0 lg:border-e lg:border-b-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          aria-label="Collection"
          size="sm"
          value={filter}
          onValueChange={(v) => v && setFilter(v)}
        >
          <SegmentedControlItem value="All">All</SegmentedControlItem>
          <SegmentedControlItem value="Starred">Starred</SegmentedControlItem>
        </SegmentedControl>
        <span className="text-xs text-muted-foreground tabular-nums">
          {visible.length} / {photos.length}
        </span>
      </div>
      <Select
        value={album || "all"}
        items={[
          { value: "all", label: "All albums" },
          ...albums.map((a) => ({ value: "@" + a, label: a })),
        ]}
        onValueChange={(v) => {
          if (v) setAlbum(v === "all" ? "" : v.slice(1))
        }}
      >
        <SelectTrigger className="w-full" aria-label="Album" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All albums</SelectItem>
          {albums.map((a) => (
            <SelectItem key={a} value={"@" + a}>
              {a}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input
        type="search"
        aria-label="Search photos"
        placeholder="Search photos"
        value={query}
        onValueChange={setQuery}
      />
      <div className="relative min-h-18 lg:flex-1">
        <div
          className="grid grid-cols-3 gap-2 p-1 md:flex md:h-18 md:overflow-x-auto md:overscroll-x-contain lg:absolute lg:inset-0 lg:h-auto lg:flex-col lg:overflow-y-auto lg:overscroll-contain"
          onKeyDown={(e) => {
            const delta = ["ArrowRight", "ArrowDown"].includes(e.key)
              ? 1
              : ["ArrowLeft", "ArrowUp"].includes(e.key)
                ? -1
                : 0
            if (!delta) return
            e.preventDefault()
            const buttons = e.currentTarget.querySelectorAll("button")
            const next =
              buttons[
                (Array.from(buttons).indexOf(e.target as HTMLButtonElement) +
                  delta +
                  buttons.length) %
                  buttons.length
              ]
            next?.focus()
            if (!browsing) next?.click()
          }}
        >
          {visible.map((p) => (
            <button
              type="button"
              key={p.src}
              aria-label={p.name}
              aria-pressed={p === current}
              className="flex min-w-0 shrink-0 flex-col items-center gap-2 rounded-md p-1 text-start transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-accent aria-pressed:ring-1 aria-pressed:ring-control md:flex-row"
              onClick={() => {
                choose(p)
                browse(false)
              }}
            >
              <ThemedImage
                light={p.thumbnail}
                dark={p.thumbnail}
                width={72}
                height={48}
                alt=""
                outline={false}
                className="aspect-square h-auto w-full shrink-0 object-cover md:h-12 md:w-18"
              />
              <span className="w-full min-w-0 flex-1 text-xs md:hidden md:text-sm lg:block">
                <span className="block truncate">{p.name}</span>
                <span className="mt-1 hidden text-xs text-muted-foreground lg:block">
                  {p.index
                    ? "Edited"
                    : p.src.startsWith("blob:")
                      ? "Import"
                      : "Original"}
                </span>
              </span>
              {p.star && (
                <StarIcon
                  className="hidden size-3 shrink-0 fill-current lg:block"
                  aria-label="Starred"
                />
              )}
            </button>
          ))}
          {!visible.length && (
            <div className="col-span-full flex items-center gap-3 lg:flex-col lg:py-4">
              <span role="status">No matches</span>
              <Button
                size="sm"
                variant="outline"
                onClick={(event) => {
                  event.currentTarget
                    .closest("aside")
                    ?.querySelector<HTMLInputElement>('input[type="search"]')
                    ?.focus()
                  setQuery("")
                  setAlbum("")
                  setFilter("All")
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
  return (
    <div
      className="mx-auto flex min-h-0 w-full max-w-screen-2xl flex-1 flex-col text-sm"
      onKeyDown={(event) => {
        if (
          event.defaultPrevented ||
          event.nativeEvent.isComposing ||
          event.altKey ||
          !(event.metaKey || event.ctrlKey) ||
          event.key.toLowerCase() !== "z" ||
          !(event.target instanceof HTMLElement) ||
          event.target.closest(
            "input:not([type=range]), textarea, [contenteditable], [role=dialog]"
          )
        )
          return
        event.preventDefault()
        historyStep(event.shiftKey ? 1 : -1)
      }}
    >
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b px-3 py-3 md:p-4 [@media(height<42rem)]:py-2">
        <div className="md:hidden">
          <Drawer
            driver="pointer"
            open={browsing}
            onOpenChange={browse}
            onOpenChangeComplete={(open) => {
              // With reduced motion the SDK can finish before it releases
              // the inert background and returns focus to the hidden trigger.
              if (!open && matchMedia("(min-width: 48rem)").matches)
                queueMicrotask(() =>
                  desktopSearch()?.focus({ preventScroll: true })
                )
            }}
          >
            <DrawerTrigger
              data-lab-press="drawer"
              render={<Button size="sm" variant="outline" />}
            >
              <ApertureIcon data-icon="inline-start" />
              Library
            </DrawerTrigger>
            <DrawerContent
              className="h-dvh"
              showCloseButton
              finalFocus={desktopSearch}
              initialFocus="content"
            >
              <DrawerHeader>
                <DrawerTitle>Photo library</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>
                <div className="-mx-4">{collection}</div>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
        </div>
        <h1 className="flex items-center gap-2 text-lg tracking-tight max-md:sr-only">
          <ApertureIcon className="size-5" />
          Stillroom
          <span className="hidden text-sm text-muted-foreground sm:inline">
            / &nbsp; Photo library
          </span>
        </h1>
        <div className="flex items-center gap-3">
          <input
            ref={picker}
            hidden
            type="file"
            multiple
            accept="image/jpeg,image/webp,image/png"
            aria-label="Import images"
            onChange={(e) => {
              void add(Array.from(e.currentTarget.files ?? []))
              e.currentTarget.value = ""
            }}
          />
          <Button
            variant="outline"
            size="sm"
            ref={importButton}
            disabled={importing}
            focusableWhenDisabled
            aria-busy={importing}
            data-pending={importing || undefined}
            onClick={() => picker.current?.click()}
          >
            <ArrowUpFromLineIcon data-icon="inline-start" />
            <span className="max-[370px]:sr-only">Import</span>
          </Button>
          {proof.save}
        </div>
      </header>
      <span role="status" className="sr-only">
        {importing ? "Reading photos…" : ""}
      </span>
      <AutoHeight>
        {problem && (
          <div className="flex items-center gap-3 border-b px-4 py-2">
            <span role="alert" className="flex-1 text-destructive">
              {problem}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                importButton.current?.focus()
                setProblem("")
              }}
            >
              Dismiss
            </Button>
          </div>
        )}
      </AutoHeight>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:flex-row lg:overflow-visible">
        <div
          ref={rail}
          className="hidden min-w-0 md:flex md:shrink-0 md:flex-col lg:flex-row lg:overflow-y-auto lg:overscroll-contain"
        >
          {collection}
        </div>
        <div className="flex min-w-0 flex-1 flex-col md:flex-row">
          <div className="top-0 z-10 flex min-w-0 flex-col bg-background md:z-auto md:flex-1 lg:overflow-y-auto lg:overscroll-contain max-md:portrait:[@media(height>=40rem)]:sticky">
            <div className="flex items-center gap-2 p-3 pointer-coarse:gap-3">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Star photo"
                aria-pressed={current.star}
                onClick={() => {
                  setSelected(current.src)
                  update({ star: !current.star })
                }}
              >
                <StarIcon className={current.star ? "fill-current" : ""} />
              </Button>
              <div className="min-w-0 flex-1">
                <h2 className="truncate" title={current.name}>
                  {current.name}
                </h2>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {proof.pixels}
                </p>
              </div>
              <Details
                key={current.src}
                photo={current}
                save={(name, nextAlbum) => {
                  update({ name, album: nextAlbum })
                  setSelected(current.src)
                  setQuery("")
                  if (album) setAlbum(nextAlbum)
                }}
              />
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Previous photo"
                disabled={visible.length < 2}
                onClick={() => step(-1)}
              >
                <ChevronLeftIcon className="rtl:rotate-180" />
              </Button>
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Next photo"
                disabled={visible.length < 2}
                onClick={() => step(1)}
              >
                <ChevronRightIcon className="rtl:rotate-180" />
              </Button>
            </div>
            {proof.preview}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3">
              <SegmentedControl
                size="sm"
                aria-label="Compare"
                value={compare ? "Original" : "Edit"}
                onValueChange={(v) => setCompare(v === "Original")}
              >
                <SegmentedControlItem value="Original">
                  Original
                </SegmentedControlItem>
                <SegmentedControlItem value="Edit">Edit</SegmentedControlItem>
              </SegmentedControl>
              <div className="flex gap-1 pointer-coarse:gap-3">
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Rotate clockwise"
                  onClick={() =>
                    change({ ...edit, turns: (edit.turns + 1) % 4 })
                  }
                >
                  <RotateCwIcon />
                </Button>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Undo adjustment"
                  focusableWhenDisabled
                  aria-keyshortcuts="Meta+Z Control+Z"
                  disabled={!current.index}
                  onClick={() => historyStep(-1)}
                >
                  <Undo2Icon />
                </Button>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Redo adjustment"
                  focusableWhenDisabled
                  aria-keyshortcuts="Meta+Shift+Z Control+Shift+Z"
                  disabled={current.index === current.history.length - 1}
                  onClick={() => historyStep(1)}
                >
                  <Redo2Icon />
                </Button>
              </div>
            </div>
          </div>
          <aside
            aria-label="Adjustments"
            className="flex w-full shrink-0 flex-col gap-4 border-t p-4 md:w-64 md:border-s md:border-t-0 lg:overflow-y-auto lg:overscroll-contain"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5">
                <SlidersHorizontalIcon className="size-4" />
                Adjustments
              </h2>
              <Button
                size="xs"
                variant="ghost"
                disabled={edit === initial}
                focusableWhenDisabled
                onClick={() => change(initial)}
              >
                Reset
              </Button>
            </div>
            <div className="max-md:order-1">
              {proof.histogram}
              <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
                <span>Shadows</span>
                <span>Highlights</span>
              </div>
            </div>
            {adjustments.map((label) => (
              <Slider
                key={label}
                aria-label={label}
                min={-100}
                max={100}
                value={edit[label]}
                divisions={10}
                onValueChange={(n) => {
                  setCompare(false)
                  setDraft({ ...edit, [label]: n })
                }}
                onValueCommit={(n) => change({ ...edit, [label]: n })}
              >
                <span className="flex justify-between">
                  {label}
                  <span className="font-mono text-xs text-muted-foreground">
                    {edit[label] > 0 ? "+" : ""}
                    {edit[label]}
                  </span>
                </span>
              </Slider>
            ))}
            <div className="flex flex-col gap-3 border-t pt-4">
              <span className="flex items-center gap-1.5">
                <ScanLineIcon className="size-4" />
                Center crop
              </span>
              <SegmentedControl
                size="sm"
                aria-label="Center crop"
                value={edit.crop}
                onValueChange={(v) => {
                  if (v) change({ ...edit, crop: v })
                }}
              >
                {["Full", "1:1", "4:5", "16:9"].map((v) => (
                  <SegmentedControlItem key={v} value={v}>
                    {v}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
            <p className="mt-auto text-xs text-pretty text-muted-foreground max-md:order-2">
              Edits stay in this tab. Export a copy to keep your changes.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
