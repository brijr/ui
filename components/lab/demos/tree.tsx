"use client"

import * as React from "react"
import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  LoaderCircleIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemCheckbox,
  TreeItemIndicator,
  TreeItemLabel,
  createTreeController,
  type TreeItemData,
} from "@/components/ui/tree"

import { Case, Demo, Pattern } from "../demo"

const files: TreeItemData[] = [
  {
    value: "app",
    label: "app",
    children: [
      { value: "app/layout.tsx", label: "layout.tsx" },
      { value: "app/page.tsx", label: "page.tsx" },
      {
        value: "app/settings",
        label: "settings",
        children: [
          { value: "app/settings/page.tsx", label: "page.tsx" },
          { value: "app/settings/billing.tsx", label: "billing.tsx" },
        ],
      },
    ],
  },
  {
    value: "components",
    label: "components",
    children: [
      { value: "components/button.tsx", label: "button.tsx" },
      { value: "components/card.tsx", label: "card.tsx" },
    ],
  },
  { value: "package.json", label: "package.json" },
  { value: "README.md", label: "README.md" },
]

const longNames: TreeItemData[] = [
  {
    value: "decks",
    label: "Board decks and quarterly planning",
    children: [
      {
        value: "decks/q3.pptx",
        label: "Q3 Board Deck — FINAL (revised) v12.pptx",
      },
      { value: "decks/q4.pptx", label: "Q4 Board Deck — draft.pptx" },
    ],
  },
  { value: ".env.production.local", label: ".env.production.local" },
]

const attachments: TreeItemData[] = [
  { value: "invoice", label: "Invoice INV-2026-000123 for Northwind.pdf" },
  { value: "contract", label: "Master services agreement, signed.docx" },
]

const folders: TreeItemData[] = [
  {
    value: "inbox",
    label: "Inbox",
    children: [
      { value: "updates", label: "Updates" },
      { value: "forums", label: "Forums" },
      { value: "promotions", label: "Promotions" },
    ],
  },
  {
    value: "projects",
    label: "Projects",
    children: [
      { value: "website", label: "Website" },
      { value: "mobile", label: "Mobile app" },
    ],
  },
  { value: "archive", label: "Archive" },
  { value: "trash", label: "Trash" },
]

const stack: TreeItemData[] = [
  {
    value: "frontend",
    label: "Frontend",
    children: [
      { value: "react", label: "React" },
      { value: "vue", label: "Vue" },
      { value: "svelte", label: "Svelte" },
    ],
  },
  {
    value: "backend",
    label: "Backend",
    children: [
      { value: "node", label: "Node" },
      {
        value: "databases",
        label: "Databases",
        children: [
          { value: "postgres", label: "Postgres" },
          { value: "sqlite", label: "SQLite" },
        ],
      },
    ],
  },
]

const plans: TreeItemData[] = [
  {
    value: "plans",
    label: "Plans",
    children: [
      { value: "free", label: "Free" },
      { value: "pro", label: "Pro" },
      { value: "enterprise", label: "Enterprise", disabled: true },
    ],
  },
  {
    value: "legacy",
    label: "Legacy plans",
    disabled: true,
    children: [{ value: "starter", label: "Starter" }],
  },
  { value: "custom", label: "Custom" },
]

const docs: TreeItemData[] = [
  {
    value: "getting-started",
    label: "Getting started",
    children: [
      { value: "introduction", label: "Introduction", href: "#introduction" },
      { value: "installation", label: "Installation", href: "#installation" },
    ],
  },
  {
    value: "guides",
    label: "Components",
    children: [
      { value: "accordion", label: "Accordion", href: "#accordion" },
      { value: "dialog", label: "Dialog", href: "#dialog" },
      { value: "tree", label: "Tree", href: "#tree" },
    ],
  },
  { value: "changelog", label: "Changelog", href: "#changelog" },
]

/** Rows with icons: a folder on branches, a file on leaves. */
function FileRows({ items }: { items: TreeItemData[] }) {
  return items.map((item) => (
    <TreeItem key={item.value} value={item.value}>
      <TreeItemLabel>
        {item.children ? (
          <>
            <TreeItemIndicator />
            <FolderIcon aria-hidden="true" />
          </>
        ) : (
          <FileIcon aria-hidden="true" />
        )}
        <span>{item.label}</span>
      </TreeItemLabel>
      {item.children ? (
        <TreeGroup>
          <FileRows items={item.children} />
        </TreeGroup>
      ) : null}
    </TreeItem>
  ))
}

function CheckRows({ items }: { items: TreeItemData[] }) {
  return items.map((item) => (
    <TreeItem key={item.value} value={item.value}>
      <TreeItemLabel>
        {item.children ? <TreeItemIndicator /> : null}
        <TreeItemCheckbox />
        <span>{item.label}</span>
      </TreeItemLabel>
      {item.children ? (
        <TreeGroup>
          <CheckRows items={item.children} />
        </TreeGroup>
      ) : null}
    </TreeItem>
  ))
}

function DocsTree() {
  const [current, setCurrent] = React.useState("tree")
  return (
    <Tree
      aria-label="Docs"
      items={docs}
      mode="none"
      current={current}
      onAction={(value, { event }) => {
        event?.preventDefault()
        setCurrent(value)
      }}
    />
  )
}

type Node = { value: string; label: string; branch?: boolean }

const tables: Node[] = [
  { value: "users", label: "users", branch: true },
  { value: "orders", label: "orders", branch: true },
]

function LazyRows({
  items,
  loaded,
}: {
  items: Node[]
  loaded: Record<string, Node[]>
}) {
  return items.map((item) => (
    <TreeItem key={item.value} value={item.value} branch={item.branch}>
      <TreeItemLabel>
        {item.branch ? (
          <TreeItemIndicator>
            {(state) =>
              state.loading ? (
                <LoaderCircleIcon aria-hidden="true" className="animate-spin" />
              ) : (
                <ChevronRightIcon aria-hidden="true" />
              )
            }
          </TreeItemIndicator>
        ) : null}
        <span>{item.label}</span>
      </TreeItemLabel>
      {loaded[item.value] ? (
        <TreeGroup>
          <LazyRows items={loaded[item.value]} loaded={loaded} />
        </TreeGroup>
      ) : null}
    </TreeItem>
  ))
}

function LazyTree() {
  const [loaded, setLoaded] = React.useState<Record<string, Node[]>>({})
  return (
    <Tree
      aria-label="Database"
      loadChildren={async (value) => {
        await new Promise((resolve) => setTimeout(resolve, 900))
        setLoaded((previous) => ({
          ...previous,
          [value]: [1, 2, 3].map((index) => ({
            value: `${value}/${index}`,
            label: `${value.slice(0, -1)}_${index}.json`,
          })),
        }))
      }}
    >
      <LazyRows items={tables} loaded={loaded} />
    </Tree>
  )
}

function ControlledTree() {
  const [controller] = React.useState(() => createTreeController())
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => controller.expandAll()}
        >
          Expand all
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => controller.collapseAll()}
        >
          Collapse all
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            controller.setValue("app/settings/billing.tsx")
            controller.reveal("app/settings/billing.tsx")
          }}
        >
          Find billing.tsx
        </Button>
      </div>
      <Tree
        aria-label="Project, with controls"
        items={files}
        controller={controller}
      />
    </div>
  )
}

export default function TreeDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full">
          <Tree
            aria-label="Project, with icons"
            items={files}
            defaultExpanded={["app", "components"]}
          >
            <FileRows items={files} />
          </Tree>
        </div>
      </Demo>
      <Demo
        title="Selection"
        note='Single selection by default. With mode="multiple", Cmd- or Ctrl-click toggles a row, Shift extends a range, and Cmd+A selects every visible row.'
      >
        <Case label='defaultValue="app/page.tsx"' className="w-64">
          <Tree
            aria-label="Project, one selected"
            items={files}
            defaultExpanded={["app"]}
            defaultValue="app/page.tsx"
          />
        </Case>
        <Case label='mode="multiple" · expandOnPress={false}' className="w-64">
          <Tree
            aria-label="Folders"
            items={folders}
            mode="multiple"
            defaultValue={["updates", "website", "archive"]}
            defaultExpanded={["inbox", "projects"]}
            expandOnPress={false}
          />
        </Case>
        <Case label='activation="automatic"' className="w-64">
          <Tree
            aria-label="Project, automatic"
            items={files}
            defaultExpanded={["components"]}
            defaultValue="components/button.tsx"
            activation="automatic"
          />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Expanded and collapsed"
          note="Without children, Tree renders rows. Leaves align with sibling branches, including in the taller touch layout."
        >
          <Case label="all collapsed" className="w-64">
            <Tree aria-label="Project, collapsed" items={files} />
          </Case>
          <Case
            label='defaultExpanded={["app", "app/settings"]}'
            className="w-64"
          >
            <Tree
              aria-label="Project, expanded"
              items={files}
              defaultExpanded={["app", "app/settings"]}
            />
          </Case>
        </Pattern>
        <Pattern
          title="Long names"
          note="A name too long for the row ends in an ellipsis before its extension, so the kind of file stays in view, and shows in full on hover. With no branch in the tree, rows start at the edge."
        >
          <Case label="cut before the extension" className="w-56">
            <Tree
              aria-label="Decks"
              items={longNames}
              defaultExpanded={["decks"]}
            />
          </Case>
          <Case label="leaves only" className="w-56">
            <Tree aria-label="Attachments" items={attachments} />
          </Case>
        </Pattern>
        <Pattern
          title="Checkboxes"
          note="checkable gives every row a checkbox, apart from the selection. Space checks the focused row, and a partly checked branch shows mixed."
        >
          <Case label='checkable · checkStrategy="trunk"' className="w-64">
            <Tree
              aria-label="Stack"
              items={stack}
              checkable
              mode="none"
              checkStrategy="trunk"
              defaultChecked={["react", "postgres"]}
              defaultExpanded={["frontend", "backend", "databases"]}
            >
              <CheckRows items={stack} />
            </Tree>
          </Case>
          <Case label="checkable · rows from items" className="w-64">
            <Tree
              aria-label="Stack, from items"
              items={stack}
              checkable
              mode="none"
              defaultChecked={["frontend"]}
              defaultExpanded={["frontend"]}
            />
          </Case>
        </Pattern>
        <Pattern
          title="Disabled"
          note="Disabled rows stay focusable so screen readers find them, but cannot be selected, checked or expanded."
        >
          <Case label="TreeItem disabled" className="w-64">
            <Tree
              aria-label="Plans"
              items={plans}
              defaultExpanded={["plans"]}
              defaultValue="pro"
            />
          </Case>
          <Case label="focusableWhenDisabled={false}" className="w-64">
            <Tree
              aria-label="Plans, skipping disabled"
              items={plans}
              defaultExpanded={["plans"]}
              focusableWhenDisabled={false}
            />
          </Case>
          <Case label="Tree disabled" className="w-64">
            <Tree
              aria-label="Plans, all disabled"
              items={plans}
              defaultExpanded={["plans"]}
              defaultValue="free"
              disabled
            />
          </Case>
        </Pattern>
        <Pattern
          title="Links and loading"
          note='mode="none" with links makes a navigation tree, and current marks the page. loadChildren fills a branch the first time it opens.'
        >
          <Case label='mode="none" · current · href' className="w-64">
            <DocsTree />
          </Case>
          <Case label="loadChildren" className="w-64">
            <LazyTree />
          </Case>
        </Pattern>
        <Pattern title="Controller" layout="stack">
          <Case label="createTreeController()" className="w-full max-w-sm">
            <ControlledTree />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
