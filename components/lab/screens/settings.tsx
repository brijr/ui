"use client"

import * as React from "react"
import { AutoHeight } from "@/components/ui/auto-height"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { ThemedImage } from "@/components/ui/themed-image"

const preferences = [
  {
    name: "comments",
    label: "Comments",
    description: "When someone replies to a proof you shared.",
    enabled: true,
  },
  {
    name: "requests",
    label: "Access requests",
    description: "When a reader asks to join this workspace.",
    enabled: true,
  },
  {
    name: "digest",
    label: "Friday digest",
    description: "New plates and proofs added to the archive.",
    enabled: false,
  },
]

export default function Settings() {
  const nameInput = React.useRef<HTMLInputElement>(null)
  const [saved, setSaved] = React.useState({
    name: "Horizon Press",
    email: "proofs@example.com",
  })
  const [previous, setPrevious] = React.useState<typeof saved>()
  const [draft, setDraft] = React.useState(saved)
  const emailInput = React.useRef<HTMLInputElement>(null)
  React.useLayoutEffect(() => {
    const name = nameInput.current
    const email = emailInput.current
    if (
      name &&
      email &&
      (name.value !== name.defaultValue || email.value !== email.defaultValue)
    )
      setDraft({ name: name.value, email: email.value })
  }, [])
  const [notice, setNotice] = React.useState("")
  const dirty = saved.name !== draft.name || saved.email !== draft.email

  function change(key: keyof typeof draft, value: string) {
    setDraft({ ...draft, [key]: value })
    setNotice("")
  }

  return (
    <div className="relative mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col gap-8 overflow-y-auto overscroll-contain px-4 py-8 text-sm sm:px-6 sm:py-12 [@media(height<50rem)]:gap-4 [@media(height<50rem)]:py-4">
      <header className="flex items-start gap-3">
        <ThemedImage
          light="/lab/art/sky-light.jpg"
          dark="/lab/art/sky-light.jpg"
          className="size-11 shrink-0 object-cover"
          width={44}
          height={44}
          alt=""
        />
        <div className="min-w-0">
          <h1 className="text-lg tracking-tight">Workspace settings</h1>
          <AutoHeight>
            <p className="mt-1 wrap-anywhere text-muted-foreground">
              {saved.name}
            </p>
          </AutoHeight>
        </div>
      </header>
      <form
        className="flex flex-col gap-4 border-t pt-6 [@media(height<42rem)]:pt-4"
        onKeyDown={(event) => {
          if (
            dirty &&
            (event.metaKey || event.ctrlKey) &&
            event.key === "Enter" &&
            !event.nativeEvent.isComposing
          ) {
            event.preventDefault()
            event.currentTarget.requestSubmit()
          }
        }}
        onSubmit={(event) => {
          event.preventDefault()
          if (!dirty) return
          const next = { ...draft, name: draft.name.trim() }
          setPrevious(saved)
          setSaved(next)
          setDraft(next)
          setNotice("Saved in this preview.")
        }}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="shrink-0 text-base">Studio imprint</h2>
          <span
            role="status"
            className="text-end text-xs text-muted-foreground"
          >
            {dirty ? "Unsaved changes" : notice}
          </span>
        </div>
        <Field name="workspace">
          <FieldLabel>Workspace name</FieldLabel>
          <Input
            ref={nameInput}
            required
            autoComplete="organization"
            maxLength={64}
            pattern=".*\S.*"
            value={draft.name}
            onValueChange={(value) => change("name", value)}
          />
          <FieldError>Enter a workspace name.</FieldError>
        </Field>
        <Field name="contact">
          <FieldLabel>Contact email</FieldLabel>
          <Input
            required
            ref={emailInput}
            type="email"
            autoComplete="email"
            value={draft.email}
            onValueChange={(value) => change("email", value)}
          />
          <FieldDescription>
            Printed beneath the studio name on shared proofs.
          </FieldDescription>
          <FieldError>Enter a valid email address.</FieldError>
        </Field>
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={!dirty} focusableWhenDisabled>
            Save changes
          </Button>
          {(dirty || previous) && (
            <Button
              variant="ghost"
              onClick={() => {
                if (!dirty && previous) {
                  setSaved(previous)
                  setDraft(previous)
                  setPrevious(undefined)
                  setNotice("Save undone.")
                } else {
                  setDraft(saved)
                  setNotice("Changes discarded.")
                }
                nameInput.current?.focus()
              }}
            >
              {dirty ? "Discard" : "Undo save"}
            </Button>
          )}
        </div>
      </form>
      <section className="flex flex-col gap-4 border-t pt-6">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-base">Email notifications</h2>
          <p className="wrap-anywhere text-muted-foreground">
            Changes apply immediately.
          </p>
        </div>
        {preferences.map((item) => (
          <Field key={item.name} name={item.name} orientation="horizontal">
            <FieldContent>
              <FieldLabel>{item.label}</FieldLabel>
              <FieldDescription>{item.description}</FieldDescription>
            </FieldContent>
            <Switch defaultChecked={item.enabled} />
          </Field>
        ))}
        <div className="flex flex-col gap-1 border-t pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <span className="shrink-0 text-muted-foreground">
            Delivery address
          </span>
          <span className="min-w-0 wrap-anywhere sm:text-end">
            {saved.email}
          </span>
        </div>
      </section>
    </div>
  )
}
