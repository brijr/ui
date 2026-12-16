import { CommandIcon, CopyIcon, CopyPlusIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { Case, Demo, Pattern } from "../demo"

export default function KbdDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <p className="text-sm">
          Press <Kbd>/</Kbd> to search from anywhere.
        </p>
      </Demo>
      <Demo title="Keys">
        <Case label="letter">
          <Kbd>K</Kbd>
        </Case>
        <Case label="word">
          <Kbd>Esc</Kbd>
        </Case>
        <Case label="symbol">
          <Kbd>⌘K</Kbd>
        </Case>
        <Case label="icon">
          <Kbd>
            <CommandIcon aria-label="Command" />
          </Kbd>
        </Case>
        <Case label="KbdGroup">
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>Shift</Kbd>
            <Kbd>P</Kbd>
          </KbdGroup>
        </Case>
        <Case label="KbdGroup · render={<kbd />}">
          <KbdGroup render={<kbd />}>
            <Kbd>G</Kbd>
            then
            <Kbd>I</Kbd>
          </KbdGroup>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="In a Button" note="It borrows the button’s own color.">
          {(["default", "outline", "secondary", "ghost"] as const).map(
            (variant) => (
              <Case key={variant} label={variant}>
                <Button variant={variant}>
                  <SearchIcon />
                  Search
                  <Kbd>⌘K</Kbd>
                </Button>
              </Case>
            )
          )}
          <Case label="destructive">
            <Button variant="destructive">
              Delete
              <Kbd>⌫</Kbd>
            </Button>
          </Case>
        </Pattern>
        <Pattern
          title="In menus and tooltips"
          note="Pass it as a shortcut part’s render."
        >
          <Case label="DropdownMenuShortcut · render={<Kbd />}">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                Edit
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem>
                  <CopyIcon />
                  Copy
                  <DropdownMenuShortcut render={<Kbd />}>
                    C
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CopyPlusIcon />
                  Duplicate
                  <DropdownMenuShortcut render={<Kbd />}>
                    D
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="tooltip">
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>
                Hover me
              </TooltipTrigger>
              <TooltipContent>
                <span className="flex items-center gap-2">
                  Copy link <Kbd>⌘L</Kbd>
                </span>
              </TooltipContent>
            </Tooltip>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
