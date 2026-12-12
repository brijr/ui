"use client"

import * as React from "react"
import {
  ArchiveIcon,
  ChevronRightIcon,
  CircleHelpIcon,
  FileIcon,
  FolderIcon,
  InboxIcon,
  PanelRightIcon,
  SendIcon,
  SettingsIcon,
  SparklesIcon,
  TagIcon,
  Trash2Icon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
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

import { Case, Demo, Pattern } from "../demo"

const mail = [
  { title: "Inbox", Icon: InboxIcon, active: true },
  { title: "Drafts", Icon: FileIcon },
  { title: "Sent", Icon: SendIcon },
  { title: "Archive", Icon: ArchiveIcon },
  { title: "Trash", Icon: Trash2Icon },
]

const projects = ["Design system", "Marketing site", "Mobile app"]

const labels = ["Clients", "Invoices", "Receipts", "Travel", "Personal"]

function AppSidebar({
  side,
  collapsible,
  label,
}: {
  side?: "left" | "right"
  collapsible?: "offcanvas" | "icon"
  label: string
}) {
  return (
    <Sidebar side={side} collapsible={collapsible} label={label}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <SparklesIcon className="size-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="truncate">Acme</span>
                <span className="truncate text-xs">Enterprise</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label={`${label}, mail`}>
          <SidebarGroup>
            <SidebarGroupLabel>Mail</SidebarGroupLabel>
            <SidebarMenu>
              {mail.map(({ title, Icon, active }) => (
                <SidebarMenuItem key={title}>
                  <SidebarMenuButton
                    isActive={active}
                    render={<a href={`#${title.toLowerCase()}`} />}
                  >
                    <Icon aria-hidden="true" />
                    <span>{title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </nav>
        <Collapsible defaultOpen render={<SidebarGroup />}>
          <SidebarGroupLabel render={<CollapsibleTrigger />}>
            Projects shared with the design team
            <ChevronRightIcon aria-hidden="true" />
          </SidebarGroupLabel>
          <CollapsibleContent>
            <SidebarMenu>
              {projects.map((project) => (
                <SidebarMenuItem key={project}>
                  <SidebarMenuButton>
                    <FolderIcon aria-hidden="true" />
                    <span>{project}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </CollapsibleContent>
        </Collapsible>
        <Collapsible render={<SidebarGroup />}>
          <SidebarGroupLabel render={<CollapsibleTrigger />}>
            Labels
            <ChevronRightIcon aria-hidden="true" />
          </SidebarGroupLabel>
          <CollapsibleContent>
            <SidebarMenu>
              {labels.map((name) => (
                <SidebarMenuItem key={name}>
                  <SidebarMenuButton size="sm">
                    <TagIcon aria-hidden="true" />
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
            <SidebarMenuButton disabled>
              <CircleHelpIcon aria-hidden="true" />
              <span>Help (disabled)</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <SettingsIcon aria-hidden="true" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

function Page({ title, trigger }: { title: string; trigger: "start" | "end" }) {
  return (
    <>
      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
        {trigger === "start" ? <SidebarTrigger /> : null}
        <span className="flex-1 truncate text-sm">{title}</span>
        {trigger === "end" ? (
          <SidebarTrigger>
            <PanelRightIcon aria-hidden="true" className="rtl:rotate-180" />
          </SidebarTrigger>
        ) : null}
      </header>
      <div className="flex flex-col gap-3 p-4">
        <div className="h-16 rounded-lg bg-muted" />
        <div className="h-16 rounded-lg bg-muted" />
        <div className="h-16 rounded-lg bg-muted" />
      </div>
    </>
  )
}

/** A fixed-height app shell, so the sidebar fills a box instead of the lab page. */
function Shell({
  label,
  side = "left",
  collapsible,
  defaultOpen,
  open,
  onOpenChange,
  mobile,
}: {
  label: string
  side?: "left" | "right"
  collapsible?: "offcanvas" | "icon"
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  mobile?: boolean
}) {
  const sidebar = (
    <AppSidebar side={side} collapsible={collapsible} label={label} />
  )
  return (
    <div className="h-96 w-full overflow-hidden rounded-xl border">
      <SidebarProvider
        defaultOpen={defaultOpen}
        open={open}
        onOpenChange={onOpenChange}
        mobile={mobile}
        className="h-full min-h-0"
      >
        {side === "left" ? sidebar : null}
        <SidebarInset render={<div />}>
          <Page title="Inbox" trigger={side === "left" ? "start" : "end"} />
        </SidebarInset>
        {side === "right" ? sidebar : null}
      </SidebarProvider>
    </div>
  )
}

function ControlledExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <Case label="open · onOpenChange" className="w-full">
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setOpen(!open)}>
          {open ? "Collapse" : "Expand"} from outside
        </Button>
        <output className="font-mono text-xs text-muted-foreground">
          open: {String(open)}
        </output>
      </div>
      <Shell
        label="Controlled sidebar"
        collapsible="icon"
        open={open}
        onOpenChange={setOpen}
      />
    </Case>
  )
}

export default function SidebarDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-full">
          <Shell label="Offcanvas sidebar" collapsible="offcanvas" />
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Collapsible"
          layout="stack"
          note="Use each header button to hide the sidebar or collapse it to icons. Below 768px, both open in a sheet."
        >
          <Case label="icon · collapsed" className="w-full">
            <Shell
              label="Icon sidebar"
              collapsible="icon"
              defaultOpen={false}
            />
          </Case>
          <Case label="offcanvas · collapsed" className="w-full">
            <Shell
              label="Hidden sidebar"
              collapsible="offcanvas"
              defaultOpen={false}
            />
          </Case>
        </Pattern>
        <Pattern
          title="Side"
          layout="stack"
          note="side follows the page’s direction. Put a right sidebar after SidebarInset so the focus order matches."
        >
          <Case label="right · icon" className="w-full">
            <Shell label="Right sidebar" side="right" collapsible="icon" />
          </Case>
        </Pattern>
        <Pattern
          title="Sheet"
          layout="stack"
          note="mobile forces the sheet that narrow windows get. The trigger opens it; Escape or the close button dismisses it."
        >
          <Case label="mobile" className="w-full">
            <Shell label="Mobile sidebar" mobile />
          </Case>
        </Pattern>
        <Pattern title="Controlled" layout="stack">
          <ControlledExample />
        </Pattern>
      </Demo>
    </>
  )
}
