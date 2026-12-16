"use client"

import * as React from "react"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ChevronDownIcon,
  ItalicIcon,
  LinkIcon,
  MousePointer2Icon,
  PencilIcon,
  RedoIcon,
  SquareIcon,
  Trash2Icon,
  TypeIcon,
  UnderlineIcon,
  UndoIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  createToolbarController,
} from "@/components/ui/toolbar"

import { Case, Demo, Pattern } from "../demo"

const variants = ["default", "outline"] as const
const sizes = ["sm", "default", "lg"] as const

const styles = [
  { label: "Bold", Icon: BoldIcon },
  { label: "Italic", Icon: ItalicIcon },
  { label: "Underline", Icon: UnderlineIcon },
]

const alignments = [
  { value: "left", label: "Align left", Icon: AlignLeftIcon },
  { value: "center", label: "Align center", Icon: AlignCenterIcon },
  { value: "right", label: "Align right", Icon: AlignRightIcon },
]

const tools = [
  { value: "select", label: "Select", Icon: MousePointer2Icon },
  { value: "draw", label: "Draw", Icon: PencilIcon },
  { value: "shape", label: "Shape", Icon: SquareIcon },
  { value: "text", label: "Text", Icon: TypeIcon },
]

function Formatting({
  label,
  variant,
  size = "default",
}: {
  label: string
  variant?: (typeof variants)[number]
  size?: (typeof sizes)[number]
}) {
  return (
    <Toolbar variant={variant} size={size} aria-label={label}>
      <ToolbarGroup aria-label="History">
        <ToolbarButton aria-label="Undo">
          <UndoIcon />
        </ToolbarButton>
        <ToolbarButton aria-label="Redo">
          <RedoIcon />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      {styles.map(({ label, Icon }) => (
        <Toggle key={label} size={size} aria-label={label}>
          <Icon />
        </Toggle>
      ))}
      <ToolbarSeparator />
      <ToggleGroup
        size={size}
        defaultValue={["left"]}
        deselectable={false}
        aria-label="Alignment"
      >
        {alignments.map(({ value, label, Icon }) => (
          <ToggleGroupItem key={value} value={value} aria-label={label}>
            <Icon />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Insert link">
        <LinkIcon />
      </ToolbarButton>
    </Toolbar>
  )
}

function ControllerExample() {
  const [toolbar] = React.useState(createToolbarController)
  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="outline" size="sm" onClick={() => toolbar.focus()}>
        Focus toolbar
      </Button>
      <Toolbar controller={toolbar} variant="outline" aria-label="Notes">
        {styles.map(({ label, Icon }) => (
          <ToolbarButton key={label} aria-label={label}>
            <Icon />
          </ToolbarButton>
        ))}
      </Toolbar>
    </div>
  )
}

export default function ToolbarDemo() {
  const [log, setLog] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="wide">
        <Formatting label="Format selection" />
      </Demo>
      <Demo
        title="Variants"
        note="Tab enters the toolbar once; the arrow keys move between its buttons, toggles and the toggle group. Moving never presses a toggle: Space or Enter does."
      >
        {variants.map((variant) => (
          <Case key={variant} label={variant} className="self-end">
            <Formatting label={`Formatting, ${variant}`} variant={variant} />
          </Case>
        ))}
      </Demo>
      <Demo
        title="Sizes"
        note="size sets the toolbar’s buttons, links and fields. Toggles take their own size. Touch targets start at 44px, even in a wrapped row."
        layout="stack"
      >
        {sizes.map((size) => (
          <Case key={size} label={`outline · ${size}`}>
            <Formatting
              label={`Formatting, size ${size}`}
              variant="outline"
              size={size}
            />
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Orientation"
          note="Vertical moves with Up and Down, like a canvas palette. Separators turn to run across."
        >
          {variants.map((variant) => (
            <Case key={variant} label={`${variant} · vertical`}>
              <Toolbar
                orientation="vertical"
                variant={variant}
                aria-label={`Canvas, ${variant}`}
              >
                <ToggleGroup
                  orientation="vertical"
                  defaultValue={["select"]}
                  deselectable={false}
                  aria-label="Tool"
                >
                  {tools.map(({ value, label, Icon }) => (
                    <ToggleGroupItem
                      key={value}
                      value={value}
                      aria-label={label}
                    >
                      <Icon />
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
                <ToolbarSeparator />
                <ToolbarButton aria-label="Delete">
                  <Trash2Icon />
                </ToolbarButton>
              </Toolbar>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Items"
          note="Text buttons, a menu trigger rendered through ToolbarButton (Down opens it), a link and a field all share the one tab stop."
          layout="stack"
        >
          <Case label="text · menu · link · input">
            <Toolbar variant="outline" aria-label="Document">
              <ToolbarButton onClick={() => setLog("Saved")}>
                Save
              </ToolbarButton>
              <DropdownMenu onAction={(value) => setLog(`Shared by ${value}`)}>
                <ToolbarButton render={<DropdownMenuTrigger />}>
                  Share
                  <ChevronDownIcon />
                </ToolbarButton>
                <DropdownMenuContent>
                  <DropdownMenuItem value="email">Email</DropdownMenuItem>
                  <DropdownMenuItem value="link">Copy link</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <ToolbarLink href="#toolbar-history">History</ToolbarLink>
              <ToolbarSeparator />
              <ToolbarInput aria-label="Find" placeholder="Find…" />
            </Toolbar>
            <output className="font-mono text-xs text-muted-foreground">
              {log}
            </output>
          </Case>
        </Pattern>
        <Pattern
          title="Disabled"
          note="Disabled items stay reachable with the arrow keys and say they’re disabled. focusableWhenDisabled false skips one instead."
        >
          <Case label="one item · group">
            <Toolbar variant="outline" aria-label="Message">
              <ToolbarButton>Reply</ToolbarButton>
              <ToolbarButton disabled>Archive</ToolbarButton>
              <ToolbarButton disabled focusableWhenDisabled={false}>
                Delete
              </ToolbarButton>
              <ToolbarSeparator />
              <ToolbarGroup disabled aria-label="History, disabled">
                <ToolbarButton aria-label="Undo">
                  <UndoIcon />
                </ToolbarButton>
                <ToolbarButton aria-label="Redo">
                  <RedoIcon />
                </ToolbarButton>
              </ToolbarGroup>
            </Toolbar>
          </Case>
          <Case label="whole toolbar">
            <Toolbar
              disabled
              variant="outline"
              aria-label="Formatting, disabled"
            >
              {styles.map(({ label, Icon }) => (
                <Toggle key={label} aria-label={label}>
                  <Icon />
                </Toggle>
              ))}
              <ToolbarSeparator />
              <ToolbarInput aria-label="Find, disabled" placeholder="Find…" />
            </Toolbar>
          </Case>
        </Pattern>
        <Pattern
          title="Loop"
          note="Arrows wrap from the last item to the first by default. With loop false they stop at the ends; Home and End still jump."
        >
          <Case label="loop false">
            <Toolbar loop={false} variant="outline" aria-label="Pages">
              {["First", "Previous", "Next", "Last"].map((label) => (
                <ToolbarButton key={label}>{label}</ToolbarButton>
              ))}
            </Toolbar>
          </Case>
        </Pattern>
        <Pattern
          title="Controller"
          note="createToolbarController().focus() returns to the item focused last, like an editor’s Alt+F10."
        >
          <ControllerExample />
        </Pattern>
        <Pattern
          title="Wrapping"
          note="A row too long for its container wraps onto another, groups included."
        >
          <Case label="narrow" className="w-56">
            <Toolbar variant="outline" aria-label="Formatting, narrow">
              <ToolbarGroup aria-label="Text">
                <ToolbarButton aria-label="Bold">
                  <BoldIcon />
                </ToolbarButton>
                <ToolbarButton aria-label="Italic">
                  <ItalicIcon />
                </ToolbarButton>
                <ToolbarButton aria-label="Underline">
                  <UnderlineIcon />
                </ToolbarButton>
                <ToolbarButton aria-label="Link">
                  <LinkIcon />
                </ToolbarButton>
                <ToolbarButton aria-label="Undo">
                  <UndoIcon />
                </ToolbarButton>
              </ToolbarGroup>
              <ToolbarSeparator />
              <ToolbarButton>Änderungen speichern</ToolbarButton>
            </Toolbar>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
