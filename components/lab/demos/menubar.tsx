"use client"

import {
  FilePlusIcon,
  FolderOpenIcon,
  MailIcon,
  MessageSquareIcon,
  PrinterIcon,
  Trash2Icon,
} from "lucide-react"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarGroupLabel,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

import { Case, Demo } from "../demo"
import { Pinned } from "../pin"

const aligns = ["start", "center", "end"] as const

const files = Array.from({ length: 30 }, (_, i) => `report-${i + 1}.csv`)

function EditMenu() {
  return (
    <MenubarMenu>
      <MenubarTrigger>Edit</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          Undo <MenubarShortcut>⌘Z</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>
          Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
        </MenubarItem>
        <MenubarSeparator />
        <MenubarItem>Cut</MenubarItem>
        <MenubarItem>Copy</MenubarItem>
        <MenubarItem>Paste</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  )
}

function HelpMenu() {
  return (
    <MenubarMenu>
      <MenubarTrigger>Help</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>Documentation</MenubarItem>
        <MenubarItem>Keyboard shortcuts</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  )
}

export default function MenubarDemo() {
  return (
    <>
      <Demo
        title="Parts"
        layout="stack"
        note="Use Pin open in the header to hold one menu of each bar open, with the Share submenu."
      >
        <Case label="icons · shortcuts · submenu · disabled · destructive">
          <div className="pb-104">
            <Menubar aria-label="Application">
              <Pinned>
                {(pin) => (
                  <MenubarMenu {...pin}>
                    <MenubarTrigger>File</MenubarTrigger>
                    <MenubarContent>
                      <MenubarLabel>Document</MenubarLabel>
                      <MenubarItem>
                        <FilePlusIcon />
                        New file
                        <MenubarShortcut>⌘N</MenubarShortcut>
                      </MenubarItem>
                      <MenubarItem>
                        <FolderOpenIcon />
                        Open…
                        <MenubarShortcut>⌘O</MenubarShortcut>
                      </MenubarItem>
                      <MenubarItem shortcut="mod+s">Save</MenubarItem>
                      <MenubarItem disabled>
                        Revert
                        <MenubarShortcut>⌘U</MenubarShortcut>
                      </MenubarItem>
                      <MenubarSeparator />
                      <MenubarSub {...pin}>
                        <MenubarSubTrigger>Share</MenubarSubTrigger>
                        <MenubarSubContent>
                          <MenubarItem>
                            <MailIcon />
                            Email link
                          </MenubarItem>
                          <MenubarItem>
                            <MessageSquareIcon />
                            Messages
                          </MenubarItem>
                        </MenubarSubContent>
                      </MenubarSub>
                      <MenubarSub>
                        <MenubarSubTrigger inset>Export</MenubarSubTrigger>
                        <MenubarSubContent>
                          <MenubarItem>PDF</MenubarItem>
                          <MenubarItem>PNG</MenubarItem>
                        </MenubarSubContent>
                      </MenubarSub>
                      <MenubarSub>
                        <MenubarSubTrigger disabled>Publish</MenubarSubTrigger>
                        <MenubarSubContent>
                          <MenubarItem>Never shown</MenubarItem>
                        </MenubarSubContent>
                      </MenubarSub>
                      <MenubarSeparator />
                      <MenubarItem inset>Inset</MenubarItem>
                      <MenubarItem inset={false}>
                        inset={"{false}"} · not inset
                      </MenubarItem>
                      <MenubarItem>
                        <PrinterIcon />
                        Print…
                        <MenubarShortcut>⌘P</MenubarShortcut>
                      </MenubarItem>
                      <MenubarSeparator />
                      <MenubarItem variant="destructive">
                        <Trash2Icon />
                        Move to trash
                      </MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                )}
              </Pinned>
              <EditMenu />
              <HelpMenu />
            </Menubar>
          </div>
        </Case>

        <Case label="checkbox · radio · group labels">
          <div className="pb-96">
            <Menubar aria-label="View options">
              <EditMenu />
              <Pinned>
                {(pin) => (
                  <MenubarMenu {...pin}>
                    <MenubarTrigger>View</MenubarTrigger>
                    <MenubarContent>
                      <MenubarGroup>
                        <MenubarGroupLabel>Show</MenubarGroupLabel>
                        <MenubarCheckboxItem value="bookmarks" defaultChecked>
                          Bookmarks bar
                        </MenubarCheckboxItem>
                        <MenubarCheckboxItem value="urls">
                          Full URLs
                        </MenubarCheckboxItem>
                        <MenubarCheckboxItem
                          value="previews"
                          defaultChecked
                          disabled
                        >
                          Tab previews
                        </MenubarCheckboxItem>
                      </MenubarGroup>
                      <MenubarSeparator />
                      <MenubarGroup>
                        <MenubarGroupLabel inset>Profile</MenubarGroupLabel>
                        <MenubarRadioGroup defaultValue="work">
                          <MenubarRadioItem value="personal">
                            Personal
                          </MenubarRadioItem>
                          <MenubarRadioItem value="work">Work</MenubarRadioItem>
                          <MenubarRadioItem value="guest" disabled>
                            Guest
                          </MenubarRadioItem>
                        </MenubarRadioGroup>
                      </MenubarGroup>
                      <MenubarSeparator />
                      <MenubarLabel inset>Label inset</MenubarLabel>
                      <MenubarItem inset>Reload</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                )}
              </Pinned>
              <HelpMenu />
            </Menubar>
          </div>
        </Case>
      </Demo>

      <Demo title="Align" layout="stack" note="The default is start.">
        {aligns.map((align) => (
          <Case key={align} label={align} className="ml-40">
            <div className="pb-24">
              <Menubar aria-label={`Align ${align}`}>
                <Pinned>
                  {(pin) => (
                    <MenubarMenu {...pin}>
                      <MenubarTrigger>Format</MenubarTrigger>
                      <MenubarContent align={align}>
                        <MenubarItem>Bold</MenubarItem>
                        <MenubarItem>Italic</MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                  )}
                </Pinned>
                <HelpMenu />
              </Menubar>
            </div>
          </Case>
        ))}
      </Demo>

      <Demo
        title="Orientation"
        note="Vertical bars move with Up and Down and open their menus to the side."
      >
        <Case label="vertical" className="mr-56">
          <Pinned>
            {(pin) => (
              <Menubar aria-label="Mailboxes" orientation="vertical">
                {["Inbox", "Drafts", "Archive"].map((label, i) => (
                  <MenubarMenu key={label} {...(i === 0 ? pin : {})}>
                    <MenubarTrigger>{label}</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem>Open {label}</MenubarItem>
                      <MenubarItem>Mark all as read</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                ))}
              </Menubar>
            )}
          </Pinned>
        </Case>
      </Demo>

      <Demo title="Content">
        <Case label="long menu">
          <Menubar aria-label="Long menu">
            <MenubarMenu>
              <MenubarTrigger>Recent</MenubarTrigger>
              <MenubarContent>
                {files.map((file) => (
                  <MenubarItem key={file}>{file}</MenubarItem>
                ))}
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </Case>
        <Case label="one item">
          <Menubar aria-label="One item">
            <MenubarMenu>
              <MenubarTrigger>Go</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Home</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </Case>
        <Case label="long labels">
          <Menubar aria-label="Long labels">
            <MenubarMenu>
              <MenubarTrigger>Move</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>
                  Move to the shared folder for the whole design team
                  <MenubarShortcut>⌘⇧M</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>Short</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </Case>
        <Case label="many menus">
          <Menubar aria-label="Many menus">
            {["File", "Edit", "Selection", "View", "Go", "Run", "Window"].map(
              (label) => (
                <MenubarMenu key={label}>
                  <MenubarTrigger>{label}</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>{label} item</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
              )
            )}
          </Menubar>
        </Case>
      </Demo>

      <Demo title="Disabled">
        <Case label="trigger disabled">
          <Menubar aria-label="Disabled trigger">
            <EditMenu />
            <MenubarMenu>
              <MenubarTrigger disabled>Share</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Never shown</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <HelpMenu />
          </Menubar>
        </Case>
        <Case label="Menubar disabled">
          <Menubar aria-label="Disabled bar" disabled>
            <EditMenu />
            <HelpMenu />
          </Menubar>
        </Case>
      </Demo>
    </>
  )
}
