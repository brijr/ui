"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerGrip,
  DrawerHandle,
  DrawerHeader,
  DrawerOutlet,
  DrawerOverlay,
  DrawerShortcut,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Case, Demo, Pattern } from "../demo"

const sides = ["bottom", "top", "left", "right"] as const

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
  "Ocean Beach",
  "Twin Peaks",
  "Sutro Baths",
  "Baker Beach",
]

function Places() {
  return (
    <ul className="flex flex-col gap-3 pb-4 text-sm">
      {places.map((place) => (
        <li key={place}>{place}</li>
      ))}
    </ul>
  )
}

export default function DrawerDemo() {
  const [renaming, setRenaming] = React.useState(false)

  return (
    <>
      <Demo title="Example" preview="plain">
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            Explore nearby places
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Places nearby</DrawerTitle>
              <DrawerDescription>
                Swipe down or press Escape to close.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <Places />
              <Places />
              <Places />
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Done</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Demo>
      <Demo
        title="Sides"
        note="Bottom by default, and swiped toward its edge to close. Use Sheet for a side panel with a close button."
      >
        {sides.map((side) => (
          <Case key={side} label={side}>
            <Drawer side={side}>
              <DrawerTrigger render={<Button variant="outline" />}>
                {side[0].toUpperCase() + side.slice(1)}
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Share this page</DrawerTitle>
                  <DrawerDescription>
                    Anyone with the link can view it.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose render={<Button />}>Copy link</DrawerClose>
                  <DrawerClose render={<Button variant="outline" />}>
                    Cancel
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Parts">
          <Case label="no DrawerBody · whole drawer scrolls">
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                Tall content
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Places nearby</DrawerTitle>
                </DrawerHeader>
                <div className="px-4">
                  <Places />
                  <Places />
                  <Places />
                </div>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="snapPoints · DrawerHandle">
            <Drawer snapPoints={[0.4, 1]}>
              <DrawerTrigger render={<Button variant="outline" />}>
                Snap points
              </DrawerTrigger>
              <DrawerContent
                className="h-11/12"
                grip={<DrawerHandle aria-label="Resize" />}
              >
                <DrawerHeader>
                  <DrawerTitle>Places nearby</DrawerTitle>
                  <DrawerDescription>
                    Drag the drawer, or press the handle, to see more.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <Places />
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="form">
            <Drawer open={renaming} onOpenChange={(open) => setRenaming(open)}>
              <DrawerTrigger render={<Button variant="outline" />}>
                Form
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Rename project</DrawerTitle>
                </DrawerHeader>
                <form
                  id="drawer-demo-rename"
                  className="px-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                    setRenaming(false)
                  }}
                >
                  <Field>
                    <FieldLabel>Name</FieldLabel>
                    <Input defaultValue="Acme" />
                  </Field>
                </form>
                <DrawerFooter>
                  <Button type="submit" form="drawer-demo-rename">
                    Save name
                  </Button>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="grip · DrawerGrip">
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                Own grip
              </DrawerTrigger>
              <DrawerContent grip={<DrawerGrip className="w-16" />}>
                <DrawerHeader>
                  <DrawerTitle>A wider grip</DrawerTitle>
                </DrawerHeader>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="showCloseButton · closeLabel · grip null">
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                Close button
              </DrawerTrigger>
              <DrawerContent
                showCloseButton
                closeLabel="Close filters"
                grip={null}
              >
                <DrawerHeader>
                  <DrawerTitle>Filters</DrawerTitle>
                  <DrawerDescription>
                    Narrow down the results.
                  </DrawerDescription>
                </DrawerHeader>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="overlay null">
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                No overlay
              </DrawerTrigger>
              <DrawerContent overlay={null}>
                <DrawerHeader>
                  <DrawerTitle>No backdrop</DrawerTitle>
                </DrawerHeader>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="overlay · DrawerOverlay">
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                Own overlay
              </DrawerTrigger>
              <DrawerContent overlay={<DrawerOverlay />}>
                <DrawerHeader>
                  <DrawerTitle>Same backdrop, placed by hand</DrawerTitle>
                </DrawerHeader>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="DrawerShortcut">
            <Drawer>
              <DrawerTrigger
                shortcut="mod+j"
                render={<Button variant="outline" />}
              >
                Open
                <DrawerShortcut className="inline-flex min-w-10 justify-end" />
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Opened from the keyboard</DrawerTitle>
                </DrawerHeader>
              </DrawerContent>
            </Drawer>
          </Case>
          <Case label="nested">
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                Nested
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Account</DrawerTitle>
                </DrawerHeader>
                <DrawerFooter>
                  <Drawer>
                    <DrawerTrigger render={<Button variant="outline" />}>
                      Change email
                    </DrawerTrigger>
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>Change email</DrawerTitle>
                      </DrawerHeader>
                      <DrawerFooter>
                        <DrawerClose render={<Button />}>
                          Save email
                        </DrawerClose>
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </Case>
        </Pattern>
        <Pattern
          title="Outlet"
          layout="stack"
          note="An outlet follows the drawer’s progress as it opens and drags."
        >
          <Case label="DrawerOutlet" className="w-full max-w-sm">
            <Drawer>
              <DrawerOutlet keyframes={{ scale: [1, 0.94] }} className="w-full">
                <div className="flex items-center justify-between rounded-xl bg-muted p-4 text-sm">
                  Inbox
                  <DrawerTrigger render={<Button size="sm" />}>
                    Compose
                  </DrawerTrigger>
                </div>
              </DrawerOutlet>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>New message</DrawerTitle>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose render={<Button />}>Send message</DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
