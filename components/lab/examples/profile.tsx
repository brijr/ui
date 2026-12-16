"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { Textarea } from "@/components/ui/textarea"

export type PublicProfile = {
  name: string
  username: string
  bio: string
  photo?: string
}

const hollis: PublicProfile = {
  name: "Hollis Grant",
  username: "hollis",
  bio: "Runs design at Acme. Mostly invoices, sometimes type.",
  photo: "/lab/art/avatar-tower.jpg",
}

const bioLimit = 160

const graphemes = new Intl.Segmenter("en-US", { granularity: "grapheme" })

// The first letter of the first and last words, as whole graphemes, so
// accents stay on. With no letters it's empty, and the fallback shows an icon.
function initials(name: string) {
  const words = name.split(/\s+/).filter((word) => /^\p{L}/u.test(word))
  return [words[0], words.length > 1 ? words.at(-1) : undefined]
    .map((word) => (word ? Array.from(graphemes.segment(word))[0].segment : ""))
    .join("")
    .toLocaleUpperCase("en-US")
}

export default function Profile({
  profile = hollis,
}: {
  profile?: PublicProfile
}) {
  const [saved, setSaved] = React.useState(profile)
  const [draft, setDraft] = React.useState(profile)
  const [status, setStatus] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const dirty =
    draft.name !== saved.name ||
    draft.username !== saved.username ||
    draft.bio !== saved.bio

  function change(key: "name" | "username" | "bio", value: string) {
    setDraft({ ...draft, [key]: value })
    setStatus("")
  }

  return (
    <Card
      render={
        <form
          onSubmit={(event) => {
            event.preventDefault()
            // The shortcut submits past the disabled button.
            if (!dirty) return
            const next = { ...draft, name: draft.name.trim() }
            setSaved(next)
            setDraft(next)
            setStatus("Saved")
            clearTimeout(timer.current)
            timer.current = setTimeout(() => setStatus(""), 2000)
          }}
        />
      }
    >
      <CardHeader>
        <CardTitle render={<h3 />}>Profile</CardTitle>
        <CardDescription>Anyone can see this.</CardDescription>
        <CardAction>
          <Avatar className="size-10">
            {saved.photo ? <AvatarImage src={saved.photo} alt="" /> : null}
            <AvatarFallback aria-hidden="true">
              {initials(saved.name) || undefined}
            </AvatarFallback>
          </Avatar>
        </CardAction>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input
              required
              pattern=".*\S.*"
              autoComplete="name"
              value={draft.name}
              onValueChange={(value) => change("name", value)}
            />
            <FieldError>Enter your name.</FieldError>
          </Field>
          <Field name="handle">
            <FieldLabel>Username</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>@</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                required
                maxLength={30}
                pattern="[A-Za-z0-9_]+"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={draft.username}
                onValueChange={(value) => change("username", value)}
              />
            </InputGroup>
            <FieldError match="valueMissing">Choose a username.</FieldError>
            <FieldError match="patternMismatch">
              Use only letters, numbers and underscores.
            </FieldError>
          </Field>
          <Field name="bio">
            <FieldLabel>Bio</FieldLabel>
            <Textarea
              maxLength={bioLimit}
              submitShortcut="mod+enter"
              value={draft.bio}
              onValueChange={(value) => change("bio", value)}
            />
            <FieldDescription className="self-end">
              <span className="tabular-nums">
                {draft.bio.length}/{bioLimit}
              </span>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-end gap-3">
        <span
          aria-live="polite"
          className="flex items-center gap-1.5 text-muted-foreground"
        >
          {status ? (
            <>
              <CheckIcon aria-hidden="true" className="size-4 text-success" />
              {status}
            </>
          ) : null}
        </span>
        <Button type="submit" size="sm" disabled={!dirty} focusableWhenDisabled>
          Save changes
        </Button>
      </CardFooter>
    </Card>
  )
}
