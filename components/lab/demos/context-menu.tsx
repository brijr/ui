import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MailIcon,
  MessageSquareIcon,
  RotateCwIcon,
  ShareIcon,
  Trash2Icon,
} from "lucide-react"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuItemIcon,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

import { Case, Demo, Pattern } from "../demo"

const area =
  "flex h-28 w-64 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground"

const files = Array.from({ length: 30 }, (_, i) => `report-${i + 1}.csv`)

export default function ContextMenuDemo() {
  return (
    <>
      <Demo title="Example" preview="plain">
        <ContextMenu>
          <ContextMenuTrigger tabIndex={0} render={<div className={area} />}>
            View options
          </ContextMenuTrigger>
          <ContextMenuContent className="w-56">
            <ContextMenuGroup>
              <ContextMenuGroupLabel>Show</ContextMenuGroupLabel>
              <ContextMenuCheckboxItem value="bookmarks" defaultChecked>
                Bookmarks bar
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem value="urls">
                Full URLs
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem value="tabs" defaultChecked disabled>
                Tab previews
              </ContextMenuCheckboxItem>
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuGroup>
              <ContextMenuGroupLabel inset>People</ContextMenuGroupLabel>
              <ContextMenuRadioGroup defaultValue="ada">
                <ContextMenuRadioItem value="ada">Ada</ContextMenuRadioItem>
                <ContextMenuRadioItem value="grace">Grace</ContextMenuRadioItem>
                <ContextMenuRadioItem value="alan" disabled>
                  Alan
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuLabel inset>Label inset</ContextMenuLabel>
          </ContextMenuContent>
        </ContextMenu>
      </Demo>
      <Demo
        title="Parts"
        note="Right-click an area or focus it and press Shift+F10. Long-press on touch to see the taller menu rows."
      >
        <Case label="icons · shortcuts · disabled · destructive">
          <ContextMenu>
            <ContextMenuTrigger tabIndex={0} render={<div className={area} />}>
              Page actions
            </ContextMenuTrigger>
            <ContextMenuContent className="w-56">
              <ContextMenuLabel>Page</ContextMenuLabel>
              <ContextMenuItem shortcut="mod+[">
                <ContextMenuItemIcon mirror>
                  <ArrowLeftIcon />
                </ContextMenuItemIcon>
                Back
              </ContextMenuItem>
              <ContextMenuItem disabled shortcut="mod+]">
                <ContextMenuItemIcon mirror>
                  <ArrowRightIcon />
                </ContextMenuItemIcon>
                Forward
              </ContextMenuItem>
              <ContextMenuItem>
                <RotateCwIcon />
                Reload
                <ContextMenuShortcut>F5</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem shortcut="mod+s">Save page as…</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem inset>Inset</ContextMenuItem>
              <ContextMenuItem inset={false}>
                inset={"{false}"} · not inset
              </ContextMenuItem>
              <ContextMenuSub>
                <ContextMenuSubTrigger>
                  <ShareIcon />
                  Share
                </ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  <ContextMenuItem>
                    <MailIcon />
                    Email link
                  </ContextMenuItem>
                  <ContextMenuItem>
                    <MessageSquareIcon />
                    Messages
                  </ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSub>
                <ContextMenuSubTrigger disabled>
                  Disabled submenu
                </ContextMenuSubTrigger>
                <ContextMenuSubContent>
                  <ContextMenuItem>Never shown</ContextMenuItem>
                </ContextMenuSubContent>
              </ContextMenuSub>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive" shortcut="mod+backspace">
                <Trash2Icon />
                Delete
              </ContextMenuItem>
              <ContextMenuItem variant="destructive" disabled>
                Delete forever
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Content">
          <Case label="long menu">
            <ContextMenu>
              <ContextMenuTrigger
                tabIndex={0}
                render={<div className={area} />}
              >
                Recent files
              </ContextMenuTrigger>
              <ContextMenuContent>
                {files.map((file) => (
                  <ContextMenuItem key={file}>{file}</ContextMenuItem>
                ))}
              </ContextMenuContent>
            </ContextMenu>
          </Case>
          <Case label="one item">
            <ContextMenu>
              <ContextMenuTrigger
                tabIndex={0}
                render={<div className={area} />}
              >
                One item
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Copy</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </Case>
          <Case label="long labels">
            <ContextMenu>
              <ContextMenuTrigger
                tabIndex={0}
                render={<div className={area} />}
              >
                Long labels
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem shortcut="mod+shift+m">
                  Move to the shared folder for the whole design team
                </ContextMenuItem>
                <ContextMenuItem>Short</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </Case>
        </Pattern>
        <Pattern title="Triggers">
          <Case label="disabled · browser menu shows">
            <ContextMenu>
              <ContextMenuTrigger
                tabIndex={0}
                disabled
                render={<div className={area} />}
              >
                Disabled area
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Never shown</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </Case>
          <Case label="unstyled trigger">
            <ContextMenu>
              <ContextMenuTrigger tabIndex={0}>
                Right-click this text
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Copy</ContextMenuItem>
                <ContextMenuItem>Look up</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
