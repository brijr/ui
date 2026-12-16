"use client"

import * as React from "react"
import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHandle,
  SheetHeader,
  SheetOutlet,
  SheetOverlay,
  SheetShortcut,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Case, Demo, Pattern } from "../demo"
import { usePreviewForm } from "../use-preview-form"

const sides = ["right", "left", "top", "bottom"] as const

const sections = Array.from({ length: 24 }, (_, i) => `Section ${i + 1}`)

const places = [
  "Blue Bottle Coffee",
  "Tartine Bakery",
  "Dolores Park",
  "Mission Dolores",
  "Ritual Coffee Roasters",
  "Bi-Rite Creamery",
  "Alamo Square",
  "The Castro Theatre",
  "Ferry Building",
  "Coit Tower",
  "Golden Gate Park",
  "Lands End",
]

export default function SheetDemo() {
  const [profile, setProfile] = React.useState({
    name: "Ada Lovelace",
    handle: "@ada",
  })
  const { open, onOpenChange, formKey } = usePreviewForm()

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="grid min-w-0 flex-1 gap-1" aria-live="polite">
            <span className="truncate text-sm">{profile.name}</span>
            <span className="truncate text-sm text-muted-foreground">
              {profile.handle}
            </span>
          </div>
          <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetTrigger render={<Button variant="outline" />}>
              Edit profile
            </SheetTrigger>
            <SheetContent initialFocus="content">
              <SheetHeader>
                <SheetTitle>Edit profile</SheetTitle>
                <SheetDescription>
                  Your name appears on comments and invoices.
                </SheetDescription>
              </SheetHeader>
              <SheetBody>
                <form
                  key={formKey}
                  id="sheet-demo-profile"
                  className="grid gap-4 py-1"
                  onSubmit={(event) => {
                    event.preventDefault()
                    const data = new FormData(event.currentTarget)
                    const name = String(data.get("name")).trim()
                    const handle = String(data.get("handle")).trim()
                    if (name && handle) {
                      setProfile({ name, handle })
                      onOpenChange(false)
                    }
                  }}
                >
                  <div className="grid gap-1.5">
                    <Label htmlFor="sheet-demo-name">Name</Label>
                    <Input
                      id="sheet-demo-name"
                      name="name"
                      required
                      pattern=".*\S.*"
                      defaultValue={profile.name}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="sheet-demo-username">Username</Label>
                    <Input
                      id="sheet-demo-username"
                      name="handle"
                      required
                      pattern=".*\S.*"
                      defaultValue={profile.handle}
                    />
                  </div>
                </form>
              </SheetBody>
              <SheetFooter>
                <Button type="submit" form="sheet-demo-profile">
                  Save changes
                </Button>
                <SheetClose render={<Button variant="outline" />}>
                  Cancel
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </Demo>
      <Demo
        title="Sides"
        note="side is a prop on the Sheet root. Sheets are modal, so none of them can be pinned. Open each one."
      >
        {sides.map((side) => (
          <Case key={side} label={side}>
            <Sheet side={side}>
              <SheetTrigger render={<Button variant="outline" />}>
                {side[0].toUpperCase() + side.slice(1)}
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Notifications</SheetTitle>
                  <SheetDescription>You’re all caught up.</SheetDescription>
                </SheetHeader>
                <SheetFooter>
                  <SheetClose render={<Button variant="outline" />}>
                    Close
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Parts">
          <Case label="showCloseButton false">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                No close button
              </SheetTrigger>
              <SheetContent showCloseButton={false}>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>
                    Close with the footer button.
                  </SheetDescription>
                </SheetHeader>
                <SheetFooter>
                  <SheetClose render={<Button />}>Apply</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="handle · snapPoints 0.5 1">
            <Sheet side="bottom" snapPoints={[0.5, 1]}>
              <SheetTrigger render={<Button variant="outline" />}>
                Handle
              </SheetTrigger>
              <SheetContent className="h-5/6">
                <SheetHandle aria-label="Resize" />
                <SheetHeader>
                  <SheetTitle>Places nearby</SheetTitle>
                  <SheetDescription>
                    Drag the sheet, or press the handle, to see more.
                  </SheetDescription>
                </SheetHeader>
                <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-4 pb-4 text-sm">
                  {places.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="title only">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Title only
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Saved</SheetTitle>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="SheetBody scrolls">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Scrolling body
              </SheetTrigger>
              <SheetContent initialFocus="content">
                <SheetHeader>
                  <SheetTitle>Table of contents</SheetTitle>
                  <SheetDescription>
                    The body scrolls, the footer stays.
                  </SheetDescription>
                </SheetHeader>
                <SheetBody>
                  <ul className="flex flex-col gap-3 text-sm">
                    {sections.map((section) => (
                      <li key={section}>{section}</li>
                    ))}
                  </ul>
                </SheetBody>
                <SheetFooter>
                  <SheetClose render={<Button variant="outline" />}>
                    Close
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="long · no inner scroll">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                No inner scroll
              </SheetTrigger>
              <SheetContent initialFocus="content">
                <SheetHeader>
                  <SheetTitle>Table of contents</SheetTitle>
                  <SheetDescription>
                    Content taller than the window.
                  </SheetDescription>
                </SheetHeader>
                <ul className="flex flex-col gap-3 px-4 text-sm">
                  {sections.map((section) => (
                    <li key={section}>{section}</li>
                  ))}
                </ul>
                <SheetFooter>
                  <SheetClose render={<Button variant="outline" />}>
                    Close
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="long title">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Long title
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>
                    Quarterly planning notes for the design and research teams
                  </SheetTitle>
                  <SheetDescription>
                    Shared with 14 people. Last edited by Grace Hopper on
                    Tuesday at 4:12 PM, with comments from three reviewers.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="className sm:max-w-lg">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Wide
              </SheetTrigger>
              <SheetContent className="sm:max-w-lg">
                <SheetHeader>
                  <SheetTitle>Wider sheet</SheetTitle>
                  <SheetDescription>
                    Width is a layout class the caller sets.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="bottom · little content">
            <Sheet side="bottom">
              <SheetTrigger render={<Button variant="outline" />}>
                Share
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Share</SheetTitle>
                  <SheetDescription>
                    Send this page to your team.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="nested">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Nested
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Project</SheetTitle>
                  <SheetDescription>
                    A second sheet pushes this one back.
                  </SheetDescription>
                </SheetHeader>
                <SheetFooter>
                  <Sheet>
                    <SheetTrigger render={<Button variant="outline" />}>
                      Members
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Members</SheetTitle>
                        <SheetDescription>
                          Close this one and the project steps forward again.
                        </SheetDescription>
                      </SheetHeader>
                      <SheetFooter>
                        <SheetClose render={<Button variant="outline" />}>
                          Done
                        </SheetClose>
                      </SheetFooter>
                    </SheetContent>
                  </Sheet>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Case>
        </Pattern>
        <Pattern
          title="Outlet"
          layout="stack"
          note="An outlet follows the sheet’s progress as it opens and drags."
        >
          <Case label="SheetOutlet" className="w-full max-w-sm">
            <Sheet>
              <SheetOutlet keyframes={{ scale: [1, 0.94] }} className="w-full">
                <div className="flex items-center justify-between rounded-xl bg-muted p-4 text-sm">
                  Inbox
                  <SheetTrigger render={<Button size="sm" />}>
                    Filter
                  </SheetTrigger>
                </div>
              </SheetOutlet>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>Show unread mail only.</SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
        </Pattern>
        <Pattern title="Triggers">
          <Case label="icon button · left">
            <Sheet side="left">
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open menu"
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription>Jump to a section.</SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="shortcut mod+b">
            <Sheet>
              <SheetTrigger
                render={<Button variant="outline" />}
                shortcut="mod+b"
              >
                Sidebar
                <SheetShortcut className="inline-flex min-w-10 justify-end" />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Sidebar</SheetTitle>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label="disabled">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />} disabled>
                Disabled
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Never opens</SheetTitle>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
        </Pattern>
        <Pattern
          title="Slots"
          note="SheetContent renders the backdrop through overlay and names its close button with closeLabel. Header and footer take render."
        >
          <Case label="overlay={null}">
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                No backdrop
              </SheetTrigger>
              <SheetContent overlay={null}>
                <SheetHeader>
                  <SheetTitle>No backdrop</SheetTitle>
                  <SheetDescription>
                    Still modal. The page behind is not dimmed.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label='overlay={<SheetOverlay className="top-14" />}'>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Backdrop below the header
              </SheetTrigger>
              <SheetContent overlay={<SheetOverlay className="top-14" />}>
                <SheetHeader>
                  <SheetTitle>Your own backdrop</SheetTitle>
                  <SheetDescription>
                    One backdrop, starting below the page header.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Case>
          <Case label='closeLabel="Fermer" · render={<header />} · render={<footer />}'>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                Paramètres
              </SheetTrigger>
              <SheetContent closeLabel="Fermer">
                <SheetHeader render={<header />}>
                  <SheetTitle>Paramètres</SheetTitle>
                  <SheetDescription>
                    Le bouton de fermeture s’appelle « Fermer ».
                  </SheetDescription>
                </SheetHeader>
                <SheetFooter render={<footer />}>
                  <SheetClose render={<Button />}>Terminé</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
