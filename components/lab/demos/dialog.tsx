"use client"

import * as React from "react"
import { SettingsIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogShortcut,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Case, Demo, Pattern } from "../demo"
import { usePreviewForm } from "../use-preview-form"

const paragraphs = [
  "These terms govern your use of the service. By creating an account, you agree to them and to the privacy policy that explains how we handle your data.",
  "You are responsible for the content you upload and for keeping your password safe. Tell us right away if you think someone else has used your account.",
  "We may change the service, and these terms, as the product grows. When a change affects you, we will let you know by email at least 30 days before it takes effect.",
  "You can stop using the service at any time. We keep your data for 30 days after you close your account, so you can export it, and then delete it.",
  "The service is provided as is. To the extent the law allows, we are not liable for indirect damages, lost profits or lost data.",
  "If you have questions about these terms, write to us. We read every message and reply within two working days.",
]

const tall = [...paragraphs, ...paragraphs, ...paragraphs]

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function Terms({ items }: { items: string[] }) {
  return (
    <>
      {items.map((paragraph, i) => (
        <p key={i} className="text-sm">
          {paragraph}
        </p>
      ))}
    </>
  )
}

export default function DialogDemo() {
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
          <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTrigger render={<Button variant="outline" />}>
              Edit profile
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Your name appears on comments and invoices.
                </DialogDescription>
              </DialogHeader>
              <form
                key={formKey}
                id="dialog-demo-profile"
                className="grid gap-4"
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
                  <Label htmlFor="dialog-demo-name">Name</Label>
                  <Input
                    id="dialog-demo-name"
                    name="name"
                    required
                    pattern=".*\S.*"
                    defaultValue={profile.name}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="dialog-demo-username">Username</Label>
                  <Input
                    id="dialog-demo-username"
                    name="handle"
                    required
                    pattern=".*\S.*"
                    defaultValue={profile.handle}
                  />
                </div>
              </form>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>
                  Cancel
                </DialogClose>
                <Button type="submit" form="dialog-demo-profile">
                  Save changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </Demo>
      <Demo
        title="Parts"
        note="Dialogs are modal, so none of them can be pinned. Open each one."
      >
        <Case label="showCloseButton false">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              No close button
            </DialogTrigger>
            <DialogContent showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>Invite sent</DialogTitle>
                <DialogDescription>
                  We emailed an invite to grace@example.com.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button />}>Done</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Case>
        <Case label="title only">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              Title only
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Saved</DialogTitle>
            </DialogContent>
          </Dialog>
        </Case>
        <Case label="no header wrapper · no footer">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              Bare
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Keyboard shortcuts</DialogTitle>
              <DialogDescription>
                Press ? anywhere to open this list.
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Content">
          <Case label="DialogBody scrolls">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Terms
              </DialogTrigger>
              <DialogContent initialFocus="content">
                <DialogHeader>
                  <DialogTitle>Terms of service</DialogTitle>
                  <DialogDescription>
                    Please read before you continue.
                  </DialogDescription>
                </DialogHeader>
                <DialogBody>
                  <div className="flex flex-col gap-3">
                    <Terms items={tall} />
                  </div>
                </DialogBody>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Decline
                  </DialogClose>
                  <DialogClose render={<Button />}>Accept</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="taller than viewport">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Tall
              </DialogTrigger>
              <DialogContent initialFocus="content">
                <DialogHeader>
                  <DialogTitle>Terms of service</DialogTitle>
                  <DialogDescription>
                    No inner scroll: the content is taller than the window.
                  </DialogDescription>
                </DialogHeader>
                <Terms items={tall} />
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Decline
                  </DialogClose>
                  <DialogClose render={<Button />}>Accept</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="long title · description">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Long title
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    Move 248 files from Quarterly planning to the shared archive
                    for the whole design team
                  </DialogTitle>
                  <DialogDescription>
                    Everyone with access to the archive will be able to see
                    these files. People who could see them in Quarterly planning
                    keep their access, and comments move with the files.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Cancel
                  </DialogClose>
                  <DialogClose render={<Button />}>Move files</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="className sm:max-w-2xl">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Wide
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Wider dialog</DialogTitle>
                  <DialogDescription>
                    Width is a layout class the caller sets.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="className sm:max-w-sm">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Narrow
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Narrow dialog</DialogTitle>
                  <DialogDescription>
                    Footer buttons sit side by side from sm up.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Cancel
                  </DialogClose>
                  <DialogClose render={<Button />}>Continue</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
        </Pattern>
        <Pattern title="Triggers">
          <Case label="shortcut mod+k">
            <Dialog>
              <DialogTrigger
                render={<Button variant="outline" />}
                shortcut="mod+k"
              >
                Search
                <DialogShortcut className="inline-flex min-w-10 justify-end" />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Search</DialogTitle>
                  <DialogDescription>Opened with a shortcut.</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="icon button">
            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="outline" size="icon" aria-label="Settings" />
                }
              >
                <SettingsIcon />
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Settings</DialogTitle>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="disabled">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />} disabled>
                Disabled
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Never opens</DialogTitle>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="focusableWhenDisabled">
            <Dialog>
              <DialogTrigger
                render={<Button variant="outline" />}
                disabled
                focusableWhenDisabled
              >
                Focusable
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Never opens</DialogTitle>
              </DialogContent>
            </Dialog>
          </Case>
        </Pattern>
        <Pattern title="Behavior">
          <Case label="close action pending">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Publish
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Publish changes</DialogTitle>
                  <DialogDescription>
                    Publish waits two seconds before it closes.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Cancel
                  </DialogClose>
                  <DialogClose render={<Button />} action={() => wait(2000)}>
                    Publish
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="nested">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Nested
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Workspace settings</DialogTitle>
                  <DialogDescription>
                    A second dialog opens on top of this one.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Dialog>
                    <DialogTrigger render={<Button variant="outline" />}>
                      Rename workspace
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Rename workspace</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-1.5">
                        <Label htmlFor="dialog-demo-workspace">Name</Label>
                        <Input id="dialog-demo-workspace" defaultValue="Acme" />
                      </div>
                      <DialogFooter>
                        <DialogClose render={<Button />}>Rename</DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="dismissible false">
            <Dialog dismissible={false}>
              <DialogTrigger render={<Button variant="outline" />}>
                Not dismissible
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Unsaved changes</DialogTitle>
                  <DialogDescription>
                    Escape and outside presses do nothing. Use a button.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button />}>Close</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="modal false">
            <Dialog modal={false}>
              <DialogTrigger render={<Button variant="outline" />}>
                Non-modal
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Beside the page</DialogTitle>
                  <DialogDescription>
                    The page stays usable and Tab can leave the dialog.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
        </Pattern>
        <Pattern
          title="Slots"
          note="DialogContent renders the backdrop through overlay and names its close button with closeLabel. Header and footer take render."
        >
          <Case label="overlay={null}">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                No backdrop
              </DialogTrigger>
              <DialogContent overlay={null}>
                <DialogHeader>
                  <DialogTitle>No backdrop</DialogTitle>
                  <DialogDescription>
                    Still modal. The page behind is not dimmed.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label='overlay={<DialogOverlay className="top-14" />}'>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Backdrop below the header
              </DialogTrigger>
              <DialogContent overlay={<DialogOverlay className="top-14" />}>
                <DialogHeader>
                  <DialogTitle>Your own backdrop</DialogTitle>
                  <DialogDescription>
                    One backdrop, starting below the page header.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label='closeLabel="Fermer"'>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Paramètres
              </DialogTrigger>
              <DialogContent closeLabel="Fermer">
                <DialogHeader>
                  <DialogTitle>Paramètres</DialogTitle>
                  <DialogDescription>
                    Le bouton de fermeture s’appelle « Fermer ».
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </Case>
          <Case label="DialogHeader render={<header />} · DialogFooter render={<footer />}">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Landmark parts
              </DialogTrigger>
              <DialogContent>
                <DialogHeader render={<header />}>
                  <DialogTitle>Landmark parts</DialogTitle>
                  <DialogDescription>
                    The header is a header element and the footer a footer.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter render={<footer />}>
                  <DialogClose render={<Button />}>Done</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
        </Pattern>
        <Pattern
          title="Sheet"
          note={'presentation="auto" does this on small touch screens.'}
        >
          <Case label='presentation="sheet"'>
            <Dialog presentation="sheet">
              <DialogTrigger render={<Button variant="outline" />}>
                As a sheet
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Share this page</DialogTitle>
                  <DialogDescription>
                    Anyone with the link can view it.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button />}>Done</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
