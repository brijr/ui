"use client"

import {
  ChevronDownIcon,
  CopyIcon,
  LinkIcon,
  MailIcon,
  MessageSquareIcon,
  MoreHorizontalIcon,
  PencilIcon,
  ShareIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuItem,
  DropdownMenuItemIcon,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

// `room` goes around the case, `pad` sits above the caption, so a pinned menu
// covers neither its neighbors nor its own caption.
const sides = [
  { side: "top", room: "in-data-room:mt-32", pad: "" },
  { side: "right", room: "in-data-room:my-12", pad: "" },
  { side: "bottom", room: "", pad: "in-data-room:pb-32" },
  { side: "left", room: "in-data-room:my-12 in-data-room:ml-40", pad: "" },
] as const

const aligns = ["start", "center", "end"] as const

const files = Array.from({ length: 30 }, (_, i) => `report-${i + 1}.csv`)

function ShortItems() {
  return (
    <>
      <DropdownMenuItem>Rename</DropdownMenuItem>
      <DropdownMenuItem>Duplicate</DropdownMenuItem>
      <DropdownMenuItem>Archive</DropdownMenuItem>
    </>
  )
}

export default function DropdownMenuDemo() {
  return (
    <>
      <Demo title="Example" preview="plain">
        <div className="flex justify-center">
          <div className="in-data-room:pb-96">
            <Pinned>
              {(pin) => (
                <DropdownMenu {...pin}>
                  <DropdownMenuTrigger render={<Button variant="outline" />}>
                    More
                    <ChevronDownIcon data-icon="inline-end" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-40">
                    <DropdownMenuItem>New tab</DropdownMenuItem>
                    <DropdownMenuSub {...pin}>
                      <DropdownMenuSubTrigger>
                        <ShareIcon />
                        Share
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>
                          <MailIcon />
                          Email link
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageSquareIcon />
                          Messages
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>More…</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger inset>
                        Inset
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <ShortItems />
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger disabled>
                        Disabled
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <ShortItems />
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Print</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </Pinned>
          </div>
        </div>
      </Demo>
      <Demo
        title="Parts"
        note="Pin open holds the menus and Share submenu open. On touch, each action gets at least 44px of height."
      >
        <Case
          label="icons · shortcuts · disabled · destructive"
          className="min-w-60"
        >
          <div className="in-data-room:pb-96">
            <Pinned>
              {(pin) => (
                <DropdownMenu {...pin}>
                  <DropdownMenuTrigger render={<Button variant="outline" />}>
                    Actions
                    <ChevronDownIcon data-icon="inline-end" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>File</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <DropdownMenuItemIcon>
                        <PencilIcon />
                      </DropdownMenuItemIcon>
                      Rename
                      <DropdownMenuShortcut>F2</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem shortcut="mod+d">
                      <CopyIcon />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem shortcut="mod+shift+c">
                      <LinkIcon />
                      Copy link
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled shortcut="mod+p">
                      <ShareIcon />
                      Publish
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Without icon</DropdownMenuItem>
                    <DropdownMenuItem inset>Inset</DropdownMenuItem>
                    <DropdownMenuItem inset={false}>
                      inset={"{false}"} · not inset
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      shortcut="mod+backspace"
                    >
                      <Trash2Icon />
                      Delete
                    </DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" disabled>
                      Delete forever
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </Pinned>
          </div>
        </Case>
        <Case label="checkbox · radio · group labels" className="w-60">
          <div className="in-data-room:pb-96">
            <Pinned>
              {(pin) => (
                <DropdownMenu {...pin}>
                  <DropdownMenuTrigger render={<Button variant="outline" />}>
                    View
                    <ChevronDownIcon data-icon="inline-end" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    <DropdownMenuGroup>
                      <DropdownMenuGroupLabel>Show</DropdownMenuGroupLabel>
                      <DropdownMenuCheckboxItem value="toolbar" defaultChecked>
                        Toolbar
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuCheckboxItem value="sidebar">
                        Sidebar
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuCheckboxItem
                        value="minimap"
                        defaultChecked
                        disabled
                      >
                        Minimap
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuCheckboxItem value="status" disabled>
                        Status bar
                      </DropdownMenuCheckboxItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuGroupLabel inset>
                        Sort by
                      </DropdownMenuGroupLabel>
                      <DropdownMenuRadioGroup defaultValue="date">
                        <DropdownMenuRadioItem value="name">
                          Name
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="date">
                          Date modified
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="size" disabled>
                          Size
                        </DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel inset>Label inset</DropdownMenuLabel>
                    <DropdownMenuItem inset>Reset view</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </Pinned>
          </div>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Sides" layout="stack">
          {sides.map(({ side, room, pad }) => (
            <Case key={side} label={side} className={room}>
              <div className={pad}>
                <Pinned>
                  {(pin) => (
                    <DropdownMenu {...pin}>
                      <DropdownMenuTrigger
                        render={<Button variant="outline" />}
                      >
                        Open
                      </DropdownMenuTrigger>
                      <DropdownMenuContent side={side}>
                        <ShortItems />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Align"
          layout="stack"
          note="side bottom, on a wide trigger. The default is start."
        >
          {aligns.map((align) => (
            <Case key={align} label={align}>
              <div className="w-full in-data-room:pb-32">
                <Pinned>
                  {(pin) => (
                    <DropdownMenu {...pin}>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="outline"
                            className="w-96 max-w-full"
                          />
                        }
                      >
                        A wide trigger
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align={align}>
                        <ShortItems />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </Pinned>
              </div>
            </Case>
          ))}
        </Pattern>
        <Pattern
          title="Long menu"
          note="Content caps at the available height and scrolls. The second case caps itself with max-h-64."
        >
          <Case label="30 items" className="w-60">
            <div className="in-data-room:pb-72">
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" />}>
                  Open file
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {files.map((file) => (
                    <DropdownMenuItem key={file}>{file}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </Case>
          <Case label="max-h-64" className="w-60">
            <div className="in-data-room:pb-72">
              <Pinned>
                {(pin) => (
                  <DropdownMenu {...pin}>
                    <DropdownMenuTrigger render={<Button variant="outline" />}>
                      Recent files
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="max-h-64">
                      <DropdownMenuLabel>Recent</DropdownMenuLabel>
                      {files.map((file) => (
                        <DropdownMenuItem key={file}>{file}</DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </Pinned>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="one item">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                One
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Rename</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="long labels">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                Long
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem shortcut="mod+shift+m">
                  Move to the shared folder for the whole design team
                </DropdownMenuItem>
                <DropdownMenuItem>Short</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="long labels · w-56">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                Wrapped
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem shortcut="mod+shift+m">
                  Move to the shared folder for the whole design team
                </DropdownMenuItem>
                <DropdownMenuItem>Short</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="only checkboxes">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                Columns
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuCheckboxItem value="name" defaultChecked>
                  Name
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem value="owner" defaultChecked>
                  Owner
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem value="size">
                  Size
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
        </Pattern>
        <Pattern title="Triggers">
          <Case label="icon button">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="More actions"
                  />
                }
              >
                <MoreHorizontalIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <ShortItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="shortcut mod+j">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="outline" />}
                shortcut="mod+j"
              >
                Commands
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <ShortItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="disabled">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="outline" />}
                disabled
              >
                Disabled
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <ShortItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="focusableWhenDisabled">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="outline" />}
                disabled
                focusableWhenDisabled
              >
                Focusable
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <ShortItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
          <Case label="unstyled trigger">
            <DropdownMenu>
              <DropdownMenuTrigger>Plain</DropdownMenuTrigger>
              <DropdownMenuContent>
                <ShortItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
        </Pattern>
        <Pattern
          title="Sheet"
          note={'presentation="auto" does this on small touch screens.'}
        >
          <Case label='presentation="sheet"'>
            <DropdownMenu presentation="sheet">
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                As a sheet
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <ShortItems />
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Copy link</DropdownMenuItem>
                    <DropdownMenuItem>Email</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
