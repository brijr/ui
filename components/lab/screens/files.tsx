"use client"

import * as React from "react"
import {
  DownloadIcon,
  FolderOpenIcon,
  SearchIcon,
  StarIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Lightbox,
  LightboxContent,
  LightboxTrigger,
  LightboxCaption,
} from "@/components/ui/lightbox"
import {
  Listbox,
  ListboxItem,
  listboxResultsRef,
} from "@/components/ui/listbox"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { ThemedImage } from "@/components/ui/themed-image"

const files = [
  {
    name: "lake",
    width: 1600,
    height: 1018,
    alt: "Mountain lake in blue and gold light",
  },
  {
    name: "dusk",
    width: 1600,
    height: 1086,
    alt: "Orange sky over a calm sea",
  },
  {
    name: "hudson",
    width: 1280,
    height: 720,
    alt: "River valley in morning haze",
  },
  { name: "ice", width: 1440, height: 960, alt: "Sailing ship among icebergs" },
  {
    name: "thistle",
    width: 800,
    height: 1220,
    alt: "Small bird above a thistle",
  },
  {
    name: "valley-dark",
    width: 1200,
    height: 800,
    alt: "Dark clouds above a valley",
  },
  { name: "sky-light", width: 1200, height: 800, alt: "Pale sky over a plain" },
]

export default function Files() {
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState("All")
  const [stars, setStars] = React.useState(["lake", "ice"])
  const [selection, setSelection] = React.useState("lake")
  const [failure, setFailure] = React.useState("")
  const [attempt, retry] = React.useReducer((n) => n + 1, 0)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const search = React.useRef<HTMLInputElement>(null)
  // Keep text entered in the server HTML before this screen hydrated.
  React.useLayoutEffect(() => {
    const field = search.current
    if (field?.value) setQuery(field.value)
  }, [])
  const visible = files.filter(
    (file) =>
      (filter === "All" || stars.includes(file.name)) &&
      (file.name + ".jpg").includes(query.trim().toLowerCase())
  )
  const file = visible.find((item) => item.name === selection) ?? visible[0]
  const starred = file && stars.includes(file.name)
  const src = file && `/lab/art/${file.name}.jpg`
  const failed = src === failure
  const image = file && {
    light: src,
    dark: src,
    width: file.width,
    height: file.height,
    alt: file.alt,
    outline: false,
  }

  return (
    <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-5 text-sm sm:gap-6 sm:px-6 sm:py-12 [@media(height<50rem)]:gap-4 [@media(height<50rem)]:py-4">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FolderOpenIcon
            strokeWidth={1.5}
            className="size-5 text-muted-foreground"
            aria-hidden
          />
          <h1 className="text-lg tracking-tight">Print archive</h1>
        </div>
        <SegmentedControl
          size="sm"
          aria-label="Collection"
          value={filter}
          onValueChange={(value) => value && setFilter(value)}
        >
          <SegmentedControlItem value="All">All files</SegmentedControlItem>
          <SegmentedControlItem value="Starred">Starred</SegmentedControlItem>
        </SegmentedControl>
      </header>
      <div
        ref={listboxResultsRef}
        className="grid shrink-0 items-start gap-6 md:grid-cols-5 md:gap-8 [@media(height<42rem)]:gap-4"
      >
        <div className="flex min-w-0 flex-col gap-3 md:col-span-2">
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              ref={search}
              type="search"
              aria-label="Search files"
              placeholder="Search files"
              value={query}
              onValueChange={setQuery}
            />
          </InputGroup>
          <div ref={listboxResultsRef} className="min-w-0">
            {file ? (
              <Listbox
                aria-label="Files"
                activation="automatic"
                value={file.name}
                onValueChange={(value) => value && setSelection(value)}
                className="max-h-48 md:max-h-none md:[@media(height<42rem)]:max-h-64"
              >
                {visible.map((item) => {
                  const url = `/lab/art/${item.name}-small.webp`
                  return (
                    <ListboxItem
                      key={item.name}
                      value={item.name}
                      aria-label={`${item.name}.jpg${stars.includes(item.name) ? ", starred" : ""}`}
                    >
                      <ThemedImage
                        light={url}
                        dark={url}
                        width={28}
                        height={28}
                        className="size-7 shrink-0 object-cover"
                        alt=""
                      />
                      <span className="flex min-w-0 flex-1">
                        <span className="truncate">{item.name}</span>
                        <span className="shrink-0 text-muted-foreground">
                          .jpg
                        </span>
                      </span>
                      {stars.includes(item.name) && <StarIcon aria-hidden />}
                    </ListboxItem>
                  )
                })}
              </Listbox>
            ) : (
              <div className="flex flex-col items-start gap-3 py-6">
                <p>{query ? "No matching files." : "No starred files yet."}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setFilter("All")
                    setQuery("")
                    search.current?.focus()
                  }}
                >
                  Show all files
                </Button>
              </div>
            )}
          </div>
          <p
            role="status"
            className="text-xs text-muted-foreground tabular-nums"
          >
            {visible.length} of {files.length} files
          </p>
        </div>
        {file && (
          <section
            aria-label="Inspector"
            className="flex min-w-0 flex-col gap-4 md:col-span-3"
          >
            <div className="relative aspect-3/2">
              <Lightbox>
                <LightboxTrigger
                  ref={(button) => {
                    trigger.current = button
                    // An eager image may already have failed before hydration.
                    const image = button?.querySelector("img")
                    if (image?.complete && !image.naturalWidth) setFailure(src)
                  }}
                  inert={failed}
                  aria-label={`Enlarge ${file.name}.jpg`}
                  className="w-full"
                >
                  <span className="block aspect-3/2 w-full bg-muted">
                    <ThemedImage
                      key={src + attempt}
                      onError={() => setFailure(src)}
                      onLoad={() => setFailure("")}
                      {...image}
                      className="size-full object-contain"
                      loading="eager"
                    />
                  </span>
                </LightboxTrigger>
                <LightboxContent title={file.alt}>
                  <ThemedImage {...image} loading="eager" />
                  <LightboxCaption>
                    {file.name}.jpg · {file.width} × {file.height} px
                  </LightboxCaption>
                </LightboxContent>
              </Lightbox>
              {failed && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-muted">
                  <span role="alert">Couldn’t load {file.name}.jpg.</span>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFailure("")
                      retry()
                      requestAnimationFrame(() =>
                        trigger.current?.focus({ preventScroll: true })
                      )
                    }}
                  >
                    Try again
                  </Button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className="me-auto min-w-0 wrap-anywhere">
                <h2 className="text-base">{file.name}.jpg</h2>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {file.width} × {file.height} px · JPEG
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Star ${file.name}.jpg`}
                aria-pressed={starred}
                onClick={() => {
                  if (starred && filter === "Starred" && visible.length === 1)
                    search.current?.focus()
                  setStars(
                    starred
                      ? stars.filter((name) => name !== file.name)
                      : [...stars, file.name]
                  )
                }}
              >
                <StarIcon className={starred ? "fill-current" : undefined} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                aria-label="Download"
                disabled={failed}
                render={<a href={src} download />}
              >
                <DownloadIcon data-icon="inline-start" />
                <span className="hidden sm:inline">Download</span>
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
