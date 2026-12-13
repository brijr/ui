"use client"

import * as React from "react"
import { Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogShortcut,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

import { Case, Demo, Pattern } from "../demo"

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export default function AlertDialogDemo() {
  const [removed, setRemoved] = React.useState(false)
  return (
    <>
      <Demo title="Example" preview="plain">
        {removed ? (
          <div className="flex items-center gap-4">
            <span role="status" className="text-sm">
              Project deleted
            </span>
            <Button variant="outline" onClick={() => setRemoved(false)}>
              Reset demo
            </Button>
          </div>
        ) : (
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>
              Delete project
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  This removes the project and its files for everyone. You can’t
                  undo this.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => setRemoved(true)}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </Demo>
      <Demo
        title="Parts"
        note="Alert dialogs are modal and never close on an outside press. Open each one."
      >
        <Case label="action variant destructive">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              <Trash2Icon data-icon="inline-start" />
              Delete
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete 3 files?</AlertDialogTitle>
                <AlertDialogDescription>
                  They move to the trash for 30 days.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Case>
        <Case label="title only">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>
              Title only
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Discard draft?</AlertDialogTitle>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep</AlertDialogCancel>
                <AlertDialogAction>Discard</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Case>
        <Case label="action only">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>
              Acknowledge
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Session expired</AlertDialogTitle>
                <AlertDialogDescription>
                  Sign in again to keep working.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction>OK</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Content">
          <Case label="long title · description">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Long text
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Remove Grace Hopper from the Quarterly planning workspace
                    and every project in it?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Grace loses access to 14 projects and 248 files right away.
                    Files she owns move to you, and her comments stay where they
                    are. If she is invited again, she starts with no access and
                    has to be added to each project. Pending invites she sent
                    are canceled, and anyone who joined through them keeps their
                    access.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Remove from workspace</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
          <Case label="AlertDialogBody scrolls">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Long list
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete 40 files?</AlertDialogTitle>
                  <AlertDialogDescription>
                    They are deleted for everyone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogBody>
                  <ul className="flex flex-col gap-3 text-sm">
                    {Array.from({ length: 40 }, (_, index) => (
                      <li key={index}>report-{index + 1}.csv</li>
                    ))}
                  </ul>
                </AlertDialogBody>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction variant="destructive">
                    Delete files
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
          <Case label="long button labels">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Long buttons
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>
                    Stay on this page and keep editing
                  </AlertDialogCancel>
                  <AlertDialogAction>
                    Leave and discard my changes
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
          <Case label="className sm:max-w-sm">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Narrow
              </AlertDialogTrigger>
              <AlertDialogContent className="sm:max-w-sm">
                <AlertDialogHeader>
                  <AlertDialogTitle>Sign out?</AlertDialogTitle>
                  <AlertDialogDescription>
                    You will need to sign in again on this device.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Sign out</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
        </Pattern>
        <Pattern title="Triggers">
          <Case label="shortcut mod+backspace">
            <AlertDialog>
              <AlertDialogTrigger
                render={<Button variant="outline" />}
                shortcut="mod+backspace"
              >
                Clear history
                <AlertDialogShortcut className="inline-flex min-w-24 justify-end" />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear history?</AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Clear</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
          <Case label="disabled">
            <AlertDialog>
              <AlertDialogTrigger
                render={<Button variant="outline" />}
                disabled
              >
                Disabled
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Never opens</AlertDialogTitle>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
          <Case label="focusableWhenDisabled">
            <AlertDialog>
              <AlertDialogTrigger
                render={<Button variant="outline" />}
                disabled
                focusableWhenDisabled
              >
                Focusable
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Never opens</AlertDialogTitle>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
        </Pattern>
        <Pattern title="Actions">
          <Case label="action pending">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Archive
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Archive this project?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Archive waits two seconds before it closes.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction action={() => wait(2000)}>
                    Archive
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>

          <Case label="disabled action">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Disabled action
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Transfer ownership?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Choose a new owner first.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction disabled>Transfer</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
        </Pattern>
        <Pattern
          title="Slots"
          note="AlertDialogContent renders the backdrop through overlay. Header and footer take render."
        >
          <Case label="overlay={null}">
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                No backdrop
              </AlertDialogTrigger>
              <AlertDialogContent overlay={null}>
                <AlertDialogHeader>
                  <AlertDialogTitle>Sign out everywhere?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Still modal. The page behind is not dimmed.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Sign out</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
          <Case label='overlay={<AlertDialogOverlay className="top-14" />} · render={<header />}'>
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Backdrop below the header
              </AlertDialogTrigger>
              <AlertDialogContent
                overlay={<AlertDialogOverlay className="top-14" />}
              >
                <AlertDialogHeader render={<header />}>
                  <AlertDialogTitle>Reset the layout?</AlertDialogTitle>
                  <AlertDialogDescription>
                    One backdrop, starting below the page header.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter render={<footer />}>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Reset</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
