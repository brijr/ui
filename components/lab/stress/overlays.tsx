"use client"

import * as React from "react"
import {
  ChevronRightIcon,
  ChevronsUpDownIcon,
  CopyIcon,
  FolderIcon,
  InboxIcon,
  InfoIcon,
  SettingsIcon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react"

import type { ToastOptions } from "@ui-sdk/react/toast"

import { art } from "@/components/lab/example-image"
import AccountMenu from "@/components/lab/examples/account-menu"
import BulkActions from "@/components/lab/examples/bulk-actions"
import DeleteProject from "@/components/lab/examples/delete-project"
import ShareLink from "@/components/lab/examples/share-link"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  Lightbox,
  LightboxCaption,
  LightboxContent,
  LightboxTrigger,
} from "@/components/ui/lightbox"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { confirm, OverlayHost } from "@/components/ui/overlay-host"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Resizable,
  ResizableHandle,
  ResizablePanel,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { ToastRegion, createToaster } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import type { Dataset, StressFixture } from "./types"

/**
 * Picks the value for a dataset. A dataset left out falls back to `worst`;
 * one given as `undefined` or `null` keeps it, for a component's defaults.
 */
function pick<T>(
  data: Dataset,
  values: { demo: T; worst: T; empty?: T; one?: T; huge?: T }
): T {
  return data in values ? (values[data] as T) : values.worst
}

const count = (n: number, one: string, many: string) =>
  `${new Intl.NumberFormat("en-US").format(n)} ${n === 1 ? one : many}`

/* ---------------------------------------------------------------- data -- */

type Action = { label: string; shortcut?: string }

const demoActions: Action[] = [
  { label: "Rename", shortcut: "mod+r" },
  { label: "Duplicate", shortcut: "mod+d" },
  { label: "Copy link" },
]

const worstActions: Action[] = [
  {
    label: "Move to “Q3 Board Deck — FINAL (revised) v12 [approved by legal]”",
    shortcut: "mod+shift+m",
  },
  { label: "Benachrichtigungseinstellungen", shortcut: "mod+alt+shift+n" },
  { label: "Paramètres de confidentialité et de sécurité", shortcut: "mod+," },
  { label: "J", shortcut: "mod+j" },
  {
    label:
      "Copy link for bartholomew.fitzgerald@northwind-industries-holdings.example.com",
  },
]

const folders = (data: Dataset) =>
  pick<string[]>(data, {
    demo: ["Design", "Marketing", "Finance"],
    worst: [
      "Northwind Industries Holdings — Customer Success (EMEA)",
      "IMG_20250914_183022_HDR_portrait_edited_edited",
      "Đặng Thị Ngọc Hân",
      "王秀英的项目",
      "نور الهدى عبد الرحمن",
      "Q",
    ],
    empty: [],
    one: ["Design"],
    huge: Array.from({ length: 200 }, (_, i) => `Folder ${i + 1}`),
  })

const actions = (data: Dataset) =>
  pick(data, {
    demo: demoActions,
    worst: worstActions,
    one: [demoActions[0]],
  })

const groupLabel = (data: Dataset) =>
  pick(data, {
    demo: "File",
    worst: "Recently opened in Northwind Industries Holdings",
  })

const destructiveLabel = (data: Dataset) =>
  pick(data, {
    demo: "Delete",
    worst: `Delete ${count(1284, "archived conversation", "archived conversations")}`,
    one: `Delete ${count(1, "archived conversation", "archived conversations")}`,
  })

const checkboxLabel = (data: Dataset) =>
  pick(data, {
    demo: "Show notifications",
    worst: "Show notifications from Christopher Alexander Montgomery III",
  })

const subLabel = (data: Dataset) =>
  pick(data, {
    demo: "Move to",
    worst: "Move to a folder shared with Aleksandra Wiśniewska-Kowalczyk",
  })

/* -------------------------------------------------------------- menus -- */

function DropdownMenuFixture({ data }: { data: Dataset }) {
  const list = folders(data)
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Open dropdown
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56">
          <DropdownMenuGroup>
            <DropdownMenuGroupLabel>{groupLabel(data)}</DropdownMenuGroupLabel>
            {actions(data).map(({ label, shortcut }) => (
              <DropdownMenuItem key={label} shortcut={shortcut}>
                <CopyIcon />
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuCheckboxItem value="notify" defaultChecked>
            {checkboxLabel(data)}
          </DropdownMenuCheckboxItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <FolderIcon />
              {subLabel(data)}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {list.length === 0 ? (
                <DropdownMenuItem disabled>No folders yet</DropdownMenuItem>
              ) : (
                list.map((name) => (
                  <DropdownMenuItem key={name}>{name}</DropdownMenuItem>
                ))
              )}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" shortcut="mod+backspace">
            <Trash2Icon />
            {destructiveLabel(data)}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Folders
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {list.length === 0 ? (
            <DropdownMenuItem disabled>No folders yet</DropdownMenuItem>
          ) : (
            list.map((name) => (
              <DropdownMenuItem key={name}>{name}</DropdownMenuItem>
            ))
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function ContextMenuFixture({ data }: { data: Dataset }) {
  const list = folders(data)
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        render={
          <div className="flex h-32 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground" />
        }
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent className="min-w-56">
        <ContextMenuGroup>
          <ContextMenuGroupLabel>{groupLabel(data)}</ContextMenuGroupLabel>
          {actions(data).map(({ label, shortcut }) => (
            <ContextMenuItem key={label} shortcut={shortcut}>
              {label}
            </ContextMenuItem>
          ))}
        </ContextMenuGroup>
        <ContextMenuCheckboxItem value="notify" defaultChecked>
          {checkboxLabel(data)}
        </ContextMenuCheckboxItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>{subLabel(data)}</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            {list.length === 0 ? (
              <ContextMenuItem disabled>No folders yet</ContextMenuItem>
            ) : (
              list.map((name) => (
                <ContextMenuItem key={name}>{name}</ContextMenuItem>
              ))
            )}
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive" shortcut="mod+backspace">
          {destructiveLabel(data)}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function MenubarFixture({ data }: { data: Dataset }) {
  const list = folders(data)
  const menus = pick(data, {
    demo: ["File", "Edit", "View"],
    worst: ["Datei", "Bearbeiten", "Ansicht", "Einfügen", "Format", "Hilfe"],
    one: ["File"],
  })
  return (
    <Menubar>
      {menus.map((menu) => (
        <MenubarMenu key={menu}>
          <MenubarTrigger>{menu}</MenubarTrigger>
          <MenubarContent>
            {actions(data).map(({ label, shortcut }) => (
              <MenubarItem key={label} shortcut={shortcut}>
                {label}
              </MenubarItem>
            ))}
            <MenubarSub>
              <MenubarSubTrigger>{subLabel(data)}</MenubarSubTrigger>
              <MenubarSubContent>
                {list.length === 0 ? (
                  <MenubarItem disabled>No folders yet</MenubarItem>
                ) : (
                  list.map((name) => (
                    <MenubarItem key={name}>{name}</MenubarItem>
                  ))
                )}
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem variant="destructive" shortcut="mod+backspace">
              {destructiveLabel(data)}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  )
}

/* ------------------------------------------------------------ command -- */

type CommandEntry = { value: string; label: string; shortcut?: string }

const commandEntries = (data: Dataset): CommandEntry[] =>
  pick<CommandEntry[]>(data, {
    demo: [
      { value: "profile", label: "Profile", shortcut: "mod+shift+p" },
      { value: "billing", label: "Billing", shortcut: "mod+shift+b" },
      { value: "settings", label: "Settings", shortcut: "mod+," },
    ],
    worst: [
      {
        value: "transfer",
        label:
          "Transfer ownership of Northwind Industries Holdings — Customer Success (EMEA)",
        shortcut: "mod+alt+shift+t",
      },
      {
        value: "notifications",
        label: "Benachrichtigungseinstellungen",
        shortcut: "mod+shift+n",
      },
      {
        value: "invite",
        label:
          "Invite bartholomew.fitzgerald@northwind-industries-holdings.example.com",
        shortcut: "mod+i",
      },
      { value: "j", label: "J" },
      {
        value: "privacy",
        label: "Paramètres de confidentialité et de sécurité",
      },
    ],
    one: [{ value: "profile", label: "Profile", shortcut: "mod+shift+p" }],
    huge: Array.from({ length: 1000 }, (_, i) => ({
      value: `project-${i + 1}`,
      label: `Project ${new Intl.NumberFormat("en-US").format(i + 1)}`,
    })),
  })

function CommandItems({ data }: { data: Dataset }) {
  return (
    <CommandGroup>
      <CommandGroupLabel>
        {pick(data, {
          demo: "Settings",
          worst:
            "Settings for Northwind Industries Holdings — Customer Success",
        })}
      </CommandGroupLabel>
      {commandEntries(data).map(({ value, label, shortcut }) => (
        <CommandItem
          key={value}
          value={value}
          label={label}
          shortcut={shortcut}
        >
          <CommandItemIcon>
            <SettingsIcon />
          </CommandItemIcon>
          <CommandItemText>{label}</CommandItemText>
          {shortcut ? <CommandShortcut /> : null}
        </CommandItem>
      ))}
    </CommandGroup>
  )
}

function CommandFixture({ data }: { data: Dataset }) {
  const [open, setOpen] = React.useState(false)
  const query = data === "empty" ? "quarterly invoice 2019" : undefined
  return (
    <div className="flex flex-col gap-4">
      <Command variant="outline" defaultQuery={query} className="max-w-md">
        <CommandInput aria-label="Search commands" placeholder="Search…" />
        <CommandEmpty>
          No results for “quarterly invoice 2019”. Try another word, or check
          the spelling.
        </CommandEmpty>
        <CommandList>
          <CommandItems data={data} />
        </CommandList>
      </Command>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" className="w-fit" />}>
          Open palette
        </DialogTrigger>
        <CommandDialogContent>
          <Command defaultQuery={query}>
            <CommandInput
              aria-label="Search commands"
              placeholder="Type a command or search"
            />
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              <CommandItems data={data} />
              <CommandSeparator />
              <CommandGroup>
                <CommandGroupLabel>Folders</CommandGroupLabel>
                {folders(data).map((name) => (
                  <CommandItem key={name} value={`folder-${name}`} label={name}>
                    <CommandItemIcon>
                      <FolderIcon />
                    </CommandItemIcon>
                    <CommandItemText>{name}</CommandItemText>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialogContent>
      </Dialog>
    </div>
  )
}

/* -------------------------------------------------------------- toast -- */

type ToastCase = { title: string; options: ToastOptions<React.ReactNode> }

const toastCases = (data: Dataset): ToastCase[] =>
  pick<ToastCase[]>(data, {
    demo: [
      {
        title: "Invoice archived",
        options: { action: { label: "Undo" }, duration: Infinity },
      },
    ],
    worst: [
      {
        title:
          "Couldn’t sync “Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf”",
        options: {
          type: "error",
          duration: Infinity,
          description:
            "bartholomew.fitzgerald@northwind-industries-holdings.example.com no longer has access to Northwind Industries Holdings, so 1,284 files stayed on this device. Ask an owner to restore access, or move the files to a folder you own.",
          action: { label: "Retry for all 1,284 files" },
        },
      },
      {
        title: "Benachrichtigungseinstellungen gespeichert",
        options: {
          duration: Infinity,
          action: { label: "Rückgängig machen" },
          cancel: { label: "Schließen" },
        },
      },
      // More long toasts than the region shows at once.
      {
        title:
          "Đặng Thị Ngọc Hân and 46 others commented on “Northwind Industries Holdings — Customer Success (EMEA) onboarding checklist”",
        options: {
          duration: Infinity,
          action: { label: "View all 47 comments" },
        },
      },
      {
        title: "Export ready",
        options: {
          duration: Infinity,
          description:
            "https://example.com/workspaces/northwind/exports/2025-09-14/northwind-industries-holdings-customer-success-emea-members.csv",
          action: { label: "Download" },
        },
      },
    ],
    empty: [{ title: "Saved", options: { duration: Infinity } }],
    one: [
      {
        title: count(1, "file deleted", "files deleted"),
        options: { action: { label: "Undo" }, duration: Infinity },
      },
    ],
    huge: Array.from({ length: 20 }, (_, i) => ({
      title: `Upload ${i + 1} of 20 finished`,
      options: { duration: Infinity },
    })),
  })

function ToastFixture({ data }: { data: Dataset }) {
  const [toast] = React.useState(() => createToaster())
  React.useEffect(() => () => toast.dismiss(), [toast])
  return (
    <>
      <ToastRegion toaster={toast} aria-label="Stress toasts" shortcut={null} />
      <Button
        variant="outline"
        className="w-fit"
        onClick={() => {
          toast.dismiss()
          for (const { title, options } of toastCases(data)) {
            toast(title, options)
          }
        }}
      >
        Show toasts
      </Button>
    </>
  )
}

/* ------------------------------------------------------------ dialogs -- */

const longBody =
  "Northwind Industries Holdings — Customer Success (EMEA) has 1,284 members, 312 shared folders and 9,876 files. When you transfer ownership, bartholomew.fitzgerald@northwind-industries-holdings.example.com becomes the only owner and can remove anyone, including you. Billing moves to their card on the next invoice, scheduled exports keep running under their name, and API keys you created stop working within 24 hours. Paramètres de confidentialité et de sécurité stay as they are. "

const dialogText = (data: Dataset) => ({
  title: pick(data, {
    demo: "Transfer ownership?",
    worst:
      "Transfer ownership of “Northwind Industries Holdings — Customer Success (EMEA)” to bartholomew.fitzgerald@northwind-industries-holdings.example.com?",
  }),
  description: pick<string | null>(data, {
    demo: "The new owner can remove you from the workspace.",
    worst: longBody.repeat(5),
    empty: null,
    huge: longBody,
  }),
  members: pick<string[]>(data, {
    demo: ["Hollis Grant", "Jo"],
    worst: [
      "Aleksandra Wiśniewska-Kowalczyk",
      "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      "Jo",
      "Đặng Thị Ngọc Hân",
    ],
    empty: [],
    one: ["Hollis Grant"],
    huge: Array.from({ length: 1000 }, (_, i) => `Member ${i + 1}`),
  }),
  confirm: pick(data, {
    demo: "Transfer",
    worst: "Transfer ownership and remove my access",
  }),
  cancel: pick(data, { demo: "Cancel", worst: "Abbrechen" }),
})

function Members({ members }: { members: string[] }) {
  if (members.length === 0) return null
  return (
    <ul className="flex flex-col gap-1 text-sm">
      {members.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  )
}

function DialogFixture({ data }: { data: Dataset }) {
  const text = dialogText(data)
  return (
    <div className="flex flex-wrap gap-2">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          Dialog with body
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{text.title}</DialogTitle>
            {text.description ? (
              <DialogDescription>
                {text.description.slice(0, 160)}
              </DialogDescription>
            ) : null}
          </DialogHeader>
          <DialogBody>
            <p className="text-sm">{text.description}</p>
            <Members members={text.members} />
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              {text.cancel}
            </DialogClose>
            <DialogClose render={<Button variant="destructive" />}>
              {text.confirm}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          Dialog without body
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{text.title}</DialogTitle>
            {text.description ? (
              <DialogDescription>{text.description}</DialogDescription>
            ) : null}
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              {text.cancel}
            </DialogClose>
            <DialogClose render={<Button />}>{text.confirm}</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function AlertDialogFixture({ data }: { data: Dataset }) {
  const text = dialogText(data)
  return (
    <div className="flex flex-wrap gap-2">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Alert dialog
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{text.title}</AlertDialogTitle>
            {text.description ? (
              <AlertDialogDescription>
                {text.description}
              </AlertDialogDescription>
            ) : null}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{text.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">
              {text.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Alert dialog with body
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{text.title}</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Members members={text.members} />
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>{text.cancel}</AlertDialogCancel>
            <AlertDialogAction>{text.confirm}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function ConfirmFixture({ data }: { data: Dataset }) {
  const text = dialogText(data)
  return (
    <>
      <OverlayHost />
      <Button
        variant="outline"
        className="w-fit"
        onClick={() =>
          confirm({
            title: text.title,
            description: text.description ?? undefined,
            confirmLabel: text.confirm,
            cancelLabel: text.cancel,
            variant: "destructive",
          })
        }
      >
        Ask with confirm()
      </Button>
    </>
  )
}

function SheetFixture({ data }: { data: Dataset }) {
  const text = dialogText(data)
  return (
    <div className="flex flex-wrap gap-2">
      {(["right", "bottom"] as const).map((side) => (
        <Sheet key={side} side={side}>
          <SheetTrigger render={<Button variant="outline" />}>
            Sheet {side}
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{text.title}</SheetTitle>
              {text.description ? (
                <SheetDescription>
                  {text.description.slice(0, 160)}
                </SheetDescription>
              ) : null}
            </SheetHeader>
            <SheetBody>
              <p className="text-sm">{text.description}</p>
              <Members members={text.members} />
            </SheetBody>
            <SheetFooter>
              <SheetClose render={<Button />}>{text.confirm}</SheetClose>
              <SheetClose render={<Button variant="outline" />}>
                {text.cancel}
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}

function DrawerFixture({ data }: { data: Dataset }) {
  const text = dialogText(data)
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" className="w-fit" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{text.title}</DrawerTitle>
          {text.description ? (
            <DrawerDescription>
              {text.description.slice(0, 160)}
            </DrawerDescription>
          ) : null}
        </DrawerHeader>
        <DrawerBody>
          <p className="text-sm">{text.description}</p>
          <Members members={text.members} />
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button />}>{text.confirm}</DrawerClose>
          <DrawerClose render={<Button variant="outline" />}>
            {text.cancel}
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/* ----------------------------------------------------------- lightbox -- */

type Picture = {
  src: string
  /** The smaller file the thumbnail shows. */
  thumb: string
  alt: string
  width: number
  height: number
  caption?: string
}

const painting = (
  image: { src: string; alt: string; width: number; height: number },
  caption?: string
): Picture => ({
  ...image,
  thumb: image.src.replace(".jpg", "-small.webp"),
  caption,
})

const pictures = (data: Dataset) =>
  pick<Picture[]>(data, {
    demo: [
      painting(art.dusk),
      painting(art.thistle),
      painting(art.ice, "A sailing ship among icebergs, oil on canvas."),
    ],
    worst: [
      {
        ...art.marshStrip,
        thumb: art.marshStrip.src,
        alt: "A panorama of a salt marsh at low tide, reeds and still channels under a pale sky",
        caption:
          "Salt marsh at low tide, stitched from 14 frames by Aleksandra Wiśniewska-Kowalczyk for Northwind Industries Holdings — Customer Success (EMEA), and approved for the Q3 Board Deck — FINAL (revised) v12 [approved by legal]. Licensed for internal use only: ask bartholomew.fitzgerald@northwind-industries-holdings.example.com before you share it outside the company.",
      },
      {
        ...art.alleyStrip,
        thumb: art.alleyStrip.src,
        alt: "A tall, narrow painting of a lane between high stone walls",
        caption: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
      },
      {
        // The file is gone: both the thumbnail and the full size 404.
        src: "/lab/art/harbour.jpg",
        thumb: "/lab/art/harbour-small.webp",
        alt: "A painted harbour at dawn, fishing boats drawn up on the shingle",
        width: 1600,
        height: 1067,
        caption: "Đặng Thị Ngọc Hân, Harbour at Dawn",
      },
      {
        src: art.avatars.bird,
        thumb: art.avatars.bird,
        alt: "A small painted bird on a branch",
        width: 256,
        height: 256,
      },
    ],
    empty: [],
    one: [painting(art.dusk)],
    huge: Array.from({ length: 60 }, (_, i) => {
      const image = [art.dusk, art.lake, art.thistle, art.hudson, art.ice][
        i % 5
      ]
      return painting({ ...image, alt: `${image.alt}, ${i + 1} of 60` })
    }),
  })

function LightboxFixture({ data }: { data: Dataset }) {
  const list = pictures(data)
  if (list.length === 0) {
    return <p className="text-sm text-muted-foreground">No images yet.</p>
  }
  return (
    <div className="flex flex-wrap items-start gap-3">
      {list.map((image) => {
        // Thumbnails keep the image's shape at a fixed width, as the lab page shows them.
        const width = 540
        const height = Math.round((width * image.height) / image.width)
        return (
          <Lightbox key={image.alt}>
            <LightboxTrigger>
              {/* eslint-disable-next-line @next/next/no-img-element -- a plain image, as an app would pass */}
              <img
                src={image.thumb}
                alt={image.alt}
                width={width}
                height={height}
                className="w-40"
              />
            </LightboxTrigger>
            <LightboxContent title={image.alt}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a plain image, as an app would pass */}
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
              />
              {image.caption ? (
                <LightboxCaption>{image.caption}</LightboxCaption>
              ) : null}
            </LightboxContent>
          </Lightbox>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------- popovers -- */

const tipText = (data: Dataset) =>
  pick(data, {
    demo: "Copy link",
    worst:
      "Copy https://example.com/workspaces/northwind/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
    one: "J",
  })

function TooltipFixture({ data }: { data: Dataset }) {
  return (
    <div className="flex items-center justify-between gap-4 pt-24">
      <Tooltip defaultOpen>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Info" />}
        >
          <InfoIcon />
        </TooltipTrigger>
        <TooltipContent>{tipText(data)}</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Copy" />}
        >
          <CopyIcon />
        </TooltipTrigger>
        <TooltipContent>{tipText(data)}</TooltipContent>
      </Tooltip>
    </div>
  )
}

const person = (data: Dataset) =>
  pick(data, {
    demo: {
      name: "Hollis Grant",
      initials: "HG",
      email: "hollis@example.com",
      bio: "Designs the billing flows.",
    },
    worst: {
      name: "Christopher Alexander Montgomery III",
      initials: "CM",
      email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      bio: "Senior Product Design Engineer, Platform Infrastructure. Leads the Paramètres de confidentialité et de sécurité rewrite for Northwind Industries Holdings — Customer Success (EMEA), and owns 1,284 open issues across 42 repositories.",
    },
    empty: { name: "J", initials: "J", email: "a@b.test", bio: "" },
  })

function HoverCardFixture({ data }: { data: Dataset }) {
  const p = person(data)
  const body = (
    <div className="flex items-start gap-3">
      <Avatar className="size-10">
        <AvatarFallback>{p.initials}</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-col gap-1">
        <span>{p.name}</span>
        <span className="text-muted-foreground">{p.email}</span>
        {p.bio ? <p>{p.bio}</p> : null}
      </div>
    </div>
  )
  return (
    <div className="flex items-start justify-between gap-4 pb-48">
      <HoverCard defaultOpen>
        <HoverCardTrigger
          href="#hover-card"
          render={<a className="text-sm underline" />}
        >
          @{p.name}
        </HoverCardTrigger>
        <HoverCardContent>
          {body}
          <HoverCardArrow />
        </HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger
          href="#hover-card"
          render={<a className="text-sm underline" />}
        >
          No arrow
        </HoverCardTrigger>
        <HoverCardContent>{body}</HoverCardContent>
      </HoverCard>
    </div>
  )
}

function PopoverFixture({ data }: { data: Dataset }) {
  const text = dialogText(data)
  return (
    <div className="flex items-start justify-between gap-4">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          Open popover
        </PopoverTrigger>
        <PopoverContent>
          <div className="flex flex-col gap-1">
            <PopoverTitle>{text.title}</PopoverTitle>
            {text.description ? (
              <PopoverDescription>{text.description}</PopoverDescription>
            ) : null}
          </div>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          End
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>{text.title}</PopoverTitle>
        </PopoverContent>
      </Popover>
    </div>
  )
}

/* --------------------------------------------------------- navigation -- */

const navLinks = (data: Dataset) =>
  pick(data, {
    demo: [
      { title: "Analytics", description: "See how people find your product." },
      { title: "Automation", description: "Run workflows when events happen." },
    ],
    worst: [
      {
        title: "Benachrichtigungseinstellungen",
        description:
          "Choose which of the 1,284 members get an email when a workflow fails.",
      },
      {
        title: "Paramètres de confidentialité et de sécurité",
        description:
          "https://example.com/workspaces/northwind/settings/security?tab=sso",
      },
      { title: "API", description: "" },
    ],
    empty: [],
    one: [{ title: "Analytics", description: "" }],
    huge: Array.from({ length: 200 }, (_, i) => ({
      title: `Guide ${i + 1}`,
      description: "",
    })),
  })

function NavigationMenuFixture({ data }: { data: Dataset }) {
  const links = navLinks(data)
  const triggers = pick(data, {
    demo: ["Products", "Resources"],
    worst: ["Produkte und Lösungen", "Ressources pour les développeurs"],
  })
  return (
    <div className="pb-80">
      <NavigationMenu aria-label="Stress">
        <NavigationMenuList className="flex-wrap justify-start">
          {triggers.map((trigger) => (
            <NavigationMenuItem key={trigger} value={trigger}>
              <NavigationMenuTrigger>{trigger}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-md max-w-full grid-cols-2 gap-1">
                  {links.map(({ title, description }) => (
                    <li key={title}>
                      <NavigationMenuLink href="#navigation-menu">
                        <NavigationMenuLinkIcon>
                          <SparklesIcon />
                        </NavigationMenuLinkIcon>
                        <span>{title}</span>
                        {description ? (
                          <span className="text-muted-foreground">
                            {description}
                          </span>
                        ) : null}
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}

const workspace = (data: Dataset) =>
  pick(data, {
    demo: { name: "Acme", plan: "Enterprise" },
    worst: {
      name: "Northwind Industries Holdings — Customer Success (EMEA)",
      plan: `Enterprise · ${count(1284, "member", "members")}`,
    },
    one: { name: "Acme", plan: count(1, "member", "members") },
  })

function SidebarFixture({ data }: { data: Dataset }) {
  const ws = workspace(data)
  const p = person(data)
  const list = folders(data)
  return (
    <div className="h-128 overflow-hidden rounded-xl border">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar label="Stress sidebar">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                    <SparklesIcon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="truncate">{ws.name}</span>
                    <span className="truncate text-xs">{ws.plan}</span>
                  </span>
                  <ChevronsUpDownIcon aria-hidden="true" className="ms-auto" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>
                {pick(data, {
                  demo: "Mail",
                  worst: "Benachrichtigungseinstellungen und Posteingang",
                })}
              </SidebarGroupLabel>
              <SidebarMenu>
                {actions(data).map(({ label }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton>
                      <InboxIcon aria-hidden="true" />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
            <Collapsible defaultOpen render={<SidebarGroup />}>
              <SidebarGroupLabel render={<CollapsibleTrigger />}>
                {pick(data, {
                  demo: "Projects",
                  worst: "Projects shared with Aleksandra Wiśniewska-Kowalczyk",
                })}
                <ChevronRightIcon aria-hidden="true" />
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarMenu>
                  {list.map((name) => (
                    <SidebarMenuItem key={name}>
                      <SidebarMenuButton>
                        <FolderIcon aria-hidden="true" />
                        <span>{name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </CollapsibleContent>
            </Collapsible>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">
                  <Avatar className="size-8">
                    <AvatarFallback>{p.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex flex-col leading-tight">
                    <span className="truncate">{p.name}</span>
                    <span className="truncate text-xs">{p.email}</span>
                  </span>
                  <ChevronsUpDownIcon aria-hidden="true" className="ms-auto" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset render={<div />}>
          <div className="flex items-center gap-2 p-4">
            <SidebarTrigger />
            <span className="truncate text-sm">{ws.name}</span>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

/* ----------------------------------------------------------- layout -- */

function ScrollAreaFixture({ data }: { data: Dataset }) {
  const rows = pick<string[]>(data, {
    demo: ["v1.2.0", "v1.1.0", "v1.0.0"],
    worst: [
      "https://example.com/workspaces/northwind/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
      "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
      "Benachrichtigungseinstellungen",
      ...Array.from({ length: 30 }, (_, i) => `Release ${i + 1}`),
    ],
    empty: [],
    one: ["v1.0.0"],
    huge: Array.from({ length: 1000 }, (_, i) => `Release ${i + 1}`),
  })
  return (
    <div className="h-56 w-full max-w-xs overflow-hidden rounded-xl border">
      <ScrollArea className="size-full">
        <div className="p-4 text-sm">
          {rows.length === 0 ? (
            <p className="text-muted-foreground">No releases yet.</p>
          ) : (
            rows.map((row) => (
              <div key={row} className="border-b py-2 last:border-0">
                {row}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

function ResizableFixture({ data }: { data: Dataset }) {
  const files = folders(data)
  return (
    <div className="h-48 w-full overflow-hidden rounded-xl border">
      <Resizable>
        <ResizablePanel defaultSize={25} minSize={15}>
          <ul className="flex flex-col gap-1 p-4 text-sm">
            {files.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize files" />
        <ResizablePanel minSize={30}>
          <p className="p-4 text-sm">
            {pick(data, {
              demo: "Editor",
              worst:
                "https://example.com/workspaces/northwind/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments",
            })}
          </p>
        </ResizablePanel>
      </Resizable>
    </div>
  )
}

/* ----------------------------------------------------------- examples -- */

function AccountMenuFixture({ data }: { data: Dataset }) {
  const p = person(data)
  const list = pick<string[]>(data, {
    demo: ["Acme", "Northwind", "Personal"],
    worst: [
      "Northwind Industries Holdings — Customer Success (EMEA)",
      "Acme",
      "Benachrichtigungseinstellungen",
    ],
    one: ["Personal"],
    huge: Array.from({ length: 200 }, (_, i) => `Workspace ${i + 1}`),
  })
  return (
    <div className="w-full max-w-xs">
      <AccountMenu
        user={{ name: p.name, initials: p.initials }}
        workspaces={list}
      />
    </div>
  )
}

function BulkActionsFixture({ data }: { data: Dataset }) {
  const files = pick(data, {
    demo: undefined,
    worst: [
      {
        name: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
        size: "48.2 MB",
      },
      {
        name: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
        size: "1.2 GB",
      },
      { name: "a.md", size: "0 B" },
    ],
    empty: [],
    one: [{ name: "notes.md", size: "6 KB" }],
    huge: Array.from({ length: 1284 }, (_, i) => ({
      name: `scan-${String(i + 1).padStart(4, "0")}.pdf`,
      size: "220 KB",
    })),
  })
  return (
    <div className="w-full max-w-md">
      <BulkActions files={files} />
    </div>
  )
}

function DeleteProjectFixture({ data }: { data: Dataset }) {
  return (
    <div className="w-full max-w-md">
      <DeleteProject
        name={pick(data, {
          demo: undefined,
          worst: "northwind-industries-holdings-customer-success-emea-billing",
        })}
      />
    </div>
  )
}

function ShareLinkFixture({ data }: { data: Dataset }) {
  return (
    <div className="w-full max-w-md">
      <ShareLink
        {...pick(data, {
          demo: {},
          worst: {
            title: "Q3 Board Deck — FINAL (revised) v12 [approved by legal]",
            workspace:
              "Northwind Industries Holdings — Customer Success (EMEA)",
            link: "https://example.com/workspaces/northwind/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
          },
        })}
      />
    </div>
  )
}

/* ------------------------------------------------------------ export -- */

export const fixtures: StressFixture[] = [
  { name: "dropdown-menu", title: "DropdownMenu", Render: DropdownMenuFixture },
  { name: "context-menu", title: "ContextMenu", Render: ContextMenuFixture },
  { name: "menubar", title: "Menubar", Render: MenubarFixture },
  { name: "command", title: "Command", Render: CommandFixture },
  {
    name: "navigation-menu",
    title: "NavigationMenu",
    Render: NavigationMenuFixture,
  },
  { name: "sidebar", title: "Sidebar", Render: SidebarFixture },
  { name: "toast", title: "Toast", Render: ToastFixture },
  { name: "tooltip", title: "Tooltip", Render: TooltipFixture },
  { name: "hover-card", title: "HoverCard", Render: HoverCardFixture },
  { name: "popover", title: "Popover", Render: PopoverFixture },
  { name: "dialog", title: "Dialog", Render: DialogFixture },
  { name: "alert-dialog", title: "AlertDialog", Render: AlertDialogFixture },
  { name: "confirm", title: "confirm() / OverlayHost", Render: ConfirmFixture },
  { name: "sheet", title: "Sheet", Render: SheetFixture },
  { name: "drawer", title: "Drawer", Render: DrawerFixture },
  { name: "lightbox", title: "Lightbox", Render: LightboxFixture },
  { name: "scroll-area", title: "ScrollArea", Render: ScrollAreaFixture },
  { name: "resizable", title: "Resizable", Render: ResizableFixture },
  {
    name: "account-menu",
    title: "Example: account-menu",
    Render: AccountMenuFixture,
  },
  {
    name: "bulk-actions",
    title: "Example: bulk-actions",
    Render: BulkActionsFixture,
  },
  {
    name: "delete-project",
    title: "Example: delete-project",
    Render: DeleteProjectFixture,
  },
  {
    name: "share-link",
    title: "Example: share-link",
    Render: ShareLinkFixture,
  },
]
