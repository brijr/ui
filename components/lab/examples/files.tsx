"use client"

import * as React from "react"
import {
  CopyIcon,
  CopyPlusIcon,
  FileIcon,
  FolderIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  createMenuController,
} from "@/components/ui/context-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from "@/components/ui/tree"

type FileNode = { name: string; children?: FileNode[] }

const defaultFiles: FileNode[] = [
  {
    name: "app",
    children: [
      { name: "layout.tsx" },
      { name: "page.tsx" },
      { name: "globals.css" },
    ],
  },
  {
    name: "components",
    children: [
      { name: "header.tsx" },
      { name: "footer.tsx" },
      { name: "button.tsx" },
    ],
  },
  { name: "public", children: [{ name: "logo.svg" }, { name: "og.png" }] },
  { name: "package.json" },
  { name: "README.md" },
]

const join = (parent: string, name: string) =>
  parent ? `${parent}/${name}` : name

const within = (path: string, folder: string) =>
  path === folder || path.startsWith(`${folder}/`)

/** The list that holds `path`, its place in it, and its folder's path. */
function locate(nodes: FileNode[], path: string, parent = "") {
  for (const [index, node] of nodes.entries()) {
    const nodePath = join(parent, node.name)
    if (nodePath === path) return { siblings: nodes, index, parent }
    if (node.children && within(path, nodePath)) {
      return locate(node.children, path, nodePath)
    }
  }
  return null
}

/** A copy of the tree with the list inside `folder` changed. */
function change(
  nodes: FileNode[],
  folder: string,
  edit: (siblings: FileNode[]) => FileNode[],
  parent = ""
): FileNode[] {
  if (folder === parent) return edit(nodes)
  return nodes.map((node) => {
    const nodePath = join(parent, node.name)
    return node.children && within(folder, nodePath)
      ? { ...node, children: change(node.children, folder, edit, nodePath) }
      : node
  })
}

/** "page.tsx" becomes "page copy.tsx", then "page copy 2.tsx". */
function copyName(node: FileNode, siblings: FileNode[]) {
  const dot = node.children ? -1 : node.name.lastIndexOf(".")
  const stem = dot > 0 ? node.name.slice(0, dot) : node.name
  const extension = dot > 0 ? node.name.slice(dot) : ""
  for (let count = 1; ; count++) {
    const name = `${stem} copy${count > 1 ? ` ${count}` : ""}${extension}`
    if (!siblings.some((sibling) => sibling.name === name)) return name
  }
}

function FileRows({ nodes, parent }: { nodes: FileNode[]; parent: string }) {
  return nodes.map((node) => {
    const path = join(parent, node.name)
    return (
      // `branch` lets the server render a folder's row before its group registers.
      <TreeItem
        key={node.name}
        value={path}
        branch={Boolean(node.children)}
        data-path={path}
      >
        <TreeItemLabel>
          {node.children ? (
            <>
              <TreeItemIndicator />
              <FolderIcon aria-hidden="true" />
            </>
          ) : (
            <FileIcon aria-hidden="true" />
          )}
          <span>{node.name}</span>
        </TreeItemLabel>
        {node.children ? (
          <TreeGroup>
            <FileRows nodes={node.children} parent={path} />
          </TreeGroup>
        ) : null}
      </TreeItem>
    )
  })
}

export default function Files({
  initialFiles = defaultFiles,
}: {
  initialFiles?: FileNode[]
}) {
  const [files, setFiles] = React.useState(initialFiles)
  const [selected, setSelected] = React.useState<string | null>("app/page.tsx")
  const [expanded, setExpanded] = React.useState(["app"])
  // The file the menu acts on. The ref reads it in handlers that run before a render.
  const [target, setTarget] = React.useState("")
  const targetRef = React.useRef("")
  const [status, setStatus] = React.useState("")
  const [menu] = React.useState(() => createMenuController())
  const area = React.useRef<HTMLDivElement>(null)
  const restore = React.useRef<HTMLButtonElement>(null)
  // Where focus goes once the menu closes, when the action moved it.
  const focusAfter = React.useRef<string | null>(null)
  const focusRestore = React.useRef(false)

  const row = (path: string | null) =>
    path
      ? area.current?.querySelector<HTMLElement>(
          `[data-path="${CSS.escape(path)}"]`
        )
      : null

  /** Points the menu at the row holding `element`, and selects it. */
  function aim(element: EventTarget, select = true) {
    const path =
      element instanceof Element
        ? element.closest<HTMLElement>("[data-path]")?.dataset.path
        : undefined
    if (path) {
      targetRef.current = path
      setTarget(path)
      if (select) setSelected(path)
    }
    return path
  }

  // Shift+F10 and the menu key, anchored to the row rather than its subtree.
  function openFromKeyboard(event: React.SyntheticEvent) {
    const path = aim(event.target)
    if (!path) return
    event.preventDefault()
    menu.open({
      anchor: row(path)?.querySelector("[data-slot=tree-label]") ?? undefined,
      focus: "first",
    })
  }

  function run(action: string) {
    const path = targetRef.current
    const spot = locate(files, path)
    if (!spot) return
    const node = spot.siblings[spot.index]
    if (action === "copy") {
      navigator.clipboard.writeText(path).then(
        () => setStatus(`Copied ${path} to the clipboard.`),
        () => setStatus(`Couldn’t copy ${path}. Check clipboard access.`)
      )
    } else if (action === "duplicate") {
      const name = copyName(node, spot.siblings)
      setFiles(
        change(files, spot.parent, (siblings) => [
          ...siblings.slice(0, spot.index + 1),
          { ...node, name },
          ...siblings.slice(spot.index + 1),
        ])
      )
      setStatus(`Added ${name}.`)
    } else if (action === "delete") {
      const next =
        spot.siblings[spot.index + 1] ?? spot.siblings[spot.index - 1]
      const focus = next ? join(spot.parent, next.name) : spot.parent || null
      focusAfter.current = focus
      focusRestore.current = focus === null
      setFiles(
        change(files, spot.parent, (siblings) =>
          siblings.filter((sibling) => sibling !== node)
        )
      )
      setExpanded((list) => list.filter((item) => !within(item, path)))
      if (selected && within(selected, path)) setSelected(focus)
      setStatus(`Deleted ${node.name}.`)
    }
  }

  React.useEffect(() => {
    // The last file is gone: focus the way back.
    if (files.length === 0 && focusRestore.current) {
      focusRestore.current = false
      restore.current?.focus()
    }
  }, [files.length])

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Web app</CardTitle>
        <CardDescription aria-live="polite">
          {status || (
            <>
              <span className="pointer-coarse:hidden">Right-click</span>
              <span className="hidden pointer-coarse:inline">
                Press and hold
              </span>{" "}
              a file for options.
            </>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {files.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No files</EmptyTitle>
              <EmptyDescription>You deleted every file.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                ref={restore}
                size="sm"
                variant="outline"
                onClick={() => {
                  setFiles(initialFiles)
                  setExpanded(["app"])
                  setSelected("app/page.tsx")
                  setStatus("Restored the files.")
                }}
              >
                Restore files
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <ContextMenu
            controller={menu}
            onAction={run}
            onOpenChange={(open) => {
              // A long press on touch opens it with no contextmenu event.
              if (open && targetRef.current) setSelected(targetRef.current)
            }}
          >
            <ContextMenuTrigger
              ref={area}
              className="-mx-2"
              onPointerDown={(event) => {
                if (event.pointerType !== "mouse") aim(event.target, false)
              }}
              onContextMenu={(event) => {
                const pointer = (event.nativeEvent as PointerEvent).pointerType
                const keyboard =
                  event.button !== 2 &&
                  !event.ctrlKey &&
                  pointer !== "touch" &&
                  pointer !== "pen"
                if (keyboard) openFromKeyboard(event)
                else if (!aim(event.target)) event.preventDefault()
              }}
              onKeyDown={(event) => {
                if (event.key === "F10" && event.shiftKey) {
                  openFromKeyboard(event)
                }
              }}
            >
              <Tree
                aria-label="Files"
                value={selected}
                onValueChange={setSelected}
                expanded={expanded}
                onExpandedChange={setExpanded}
              >
                <FileRows nodes={files} parent="" />
              </Tree>
            </ContextMenuTrigger>
            <ContextMenuContent
              className="w-48"
              finalFocus={() => {
                const path = focusAfter.current ?? targetRef.current
                focusAfter.current = null
                return row(path)
              }}
            >
              <ContextMenuGroup>
                <ContextMenuGroupLabel>
                  {target.split("/").pop()}
                </ContextMenuGroupLabel>
                <ContextMenuItem value="copy">
                  <CopyIcon aria-hidden="true" />
                  Copy path
                </ContextMenuItem>
                <ContextMenuItem value="duplicate">
                  <CopyPlusIcon aria-hidden="true" />
                  Duplicate
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem value="delete" variant="destructive">
                  <Trash2Icon aria-hidden="true" />
                  Delete
                </ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        )}
      </CardContent>
    </Card>
  )
}
