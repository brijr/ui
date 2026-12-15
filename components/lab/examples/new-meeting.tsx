"use client"

import * as React from "react"
import { CircleCheckIcon, XIcon } from "lucide-react"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteList,
  AutocompleteTrigger,
} from "@/components/ui/autocomplete"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { DateInput } from "@/components/ui/date-input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { TimeInput } from "@/components/ui/time-input"

type Person = { name: string; email: string }

const defaultTeam: Person[] = [
  { name: "Hollis Grant", email: "hollis@example.com" },
  { name: "Ines Duarte", email: "ines@example.com" },
  { name: "Theo Park", email: "theo@example.com" },
  { name: "Lena", email: "lena@example.com" },
  { name: "Marta", email: "marta@example.com" },
]

const defaultGuests: Person[] = [defaultTeam[1]]

const minutes = (time: string) => {
  const [hours, mins] = time.split(":").map(Number)
  return hours * 60 + mins
}

const time = (total: number) =>
  [Math.floor(total / 60), total % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":")

// "10:00" reads as 10:00 AM, without the page's locale.
const clock = (value: string) => {
  const [hours, mins] = value.split(":").map(Number)
  return `${hours % 12 || 12}:${String(mins).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`
}

const length = (total: number) => {
  const hours = Math.floor(total / 60)
  const mins = total % 60
  if (!hours) return `${mins} min`
  return mins ? `${hours} hr ${mins} min` : `${hours} hr`
}

const isEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)

export default function NewMeeting({
  team = defaultTeam,
  guests: initialGuests = defaultGuests,
}: {
  team?: Person[]
  guests?: Person[]
}) {
  const [start, setStart] = React.useState<string | null>("10:00")
  const [end, setEnd] = React.useState<string | null>("10:45")
  const [guests, setGuests] = React.useState(initialGuests)
  const [query, setQuery] = React.useState("")
  const [notice, setNotice] = React.useState("")
  const [scheduled, setScheduled] = React.useState<string | null>(null)
  const input = React.useRef<HTMLInputElement>(null)

  const span = start && end ? minutes(end) - minutes(start) : null
  const early = span !== null && span <= 0
  const invited = (email: string) =>
    guests.some((guest) => guest.email === email)
  const available = team.filter((person) => !invited(person.email))
  const typed = query.trim()

  const add = (person: Person) => {
    if (!invited(person.email)) {
      setGuests([...guests, person])
      setNotice(`Added ${person.name}.`)
      setScheduled(null)
    }
    setQuery("")
  }

  return (
    <Card
      render={
        <form
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const day = new Intl.DateTimeFormat("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            }).format(new Date(`${data.get("date")}T00:00:00Z`))
            const title = String(data.get("title")).trim()
            const count =
              guests.length === 1
                ? "1 guest"
                : `${guests.length || "no"} guests`
            setScheduled(
              `${title} on ${day}, ${clock(String(start))} to ${clock(String(end))}, with ${count}.`
            )
          }}
        />
      }
    >
      <CardHeader>
        <CardTitle render={<h3 />}>New meeting</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel>Title</FieldLabel>
            <Input
              name="title"
              required
              pattern=".*\S.*"
              autoComplete="off"
              placeholder="Design review"
              onValueChange={() => setScheduled(null)}
            />
            <FieldError>Add a title.</FieldError>
          </Field>
          <Field>
            <FieldLabel>Date</FieldLabel>
            <DateInput
              name="date"
              locale="en-US"
              required
              defaultValue="2026-11-18"
              onValueChange={() => setScheduled(null)}
            />
            <FieldError>Enter a date.</FieldError>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel>Start</FieldLabel>
              <TimeInput
                name="start"
                locale="en-US"
                required
                value={start}
                onValueChange={(next) => {
                  setStart(next)
                  setScheduled(null)
                }}
              />
              <FieldError>Enter a start time.</FieldError>
            </Field>
            <Field invalid={early || undefined}>
              <div className="flex items-baseline justify-between gap-2">
                <FieldLabel>End</FieldLabel>
                {span !== null && !early ? (
                  <FieldDescription>
                    <span className="tabular-nums">{length(span)}</span>
                  </FieldDescription>
                ) : null}
              </div>
              <TimeInput
                name="end"
                locale="en-US"
                required
                // The end must come after the start, not at the same minute.
                min={
                  start ? time(Math.min(minutes(start) + 1, 1439)) : undefined
                }
                value={end}
                onValueChange={(next) => {
                  setEnd(next)
                  setScheduled(null)
                }}
              />
              {early && start ? (
                <FieldError match>
                  Choose a time after {clock(start)}.
                </FieldError>
              ) : (
                <FieldError>Enter an end time.</FieldError>
              )}
            </Field>
          </div>
          <Field>
            <FieldLabel>Guests</FieldLabel>
            <Autocomplete
              autoHighlight
              value={query}
              onValueChange={(next, details) => {
                const person = team.find(
                  (member) => member.email === details.item?.value
                )
                if (person) add(person)
                else setQuery(next)
              }}
              onSubmit={(text, { event }) => {
                // Enter adds an email from outside the team, and never
                // schedules the meeting.
                event?.preventDefault()
                const email = text.trim().toLowerCase()
                if (isEmail(email)) add({ name: email, email })
              }}
            >
              <AutocompleteInput
                ref={input}
                autoComplete="off"
                placeholder="Name or email"
                trigger={<AutocompleteTrigger aria-label="Show team" />}
              />
              <AutocompleteContent>
                <AutocompleteEmpty>
                  {isEmail(typed)
                    ? `Press Enter to add ${typed}.`
                    : available.length
                      ? "No one on the team matches."
                      : "Everyone on the team is invited."}
                </AutocompleteEmpty>
                <AutocompleteList>
                  {available.map((person) => (
                    <AutocompleteItem
                      key={person.email}
                      value={person.email}
                      label={person.name}
                      keywords={[person.email]}
                    >
                      <AutocompleteItemText>{person.name}</AutocompleteItemText>
                      <span className="ms-auto truncate text-muted-foreground">
                        {person.email}
                      </span>
                    </AutocompleteItem>
                  ))}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
            <p aria-live="polite" className="sr-only">
              {notice}
            </p>
            {guests.length ? (
              <ul
                aria-label="Guests"
                className="flex flex-col gap-1 pointer-coarse:gap-4.5"
              >
                {guests.map((guest) => (
                  <li key={guest.email} className="flex items-center gap-2">
                    <span className="min-w-0 truncate">{guest.name}</span>
                    {guest.name !== guest.email ? (
                      <span className="min-w-0 flex-1 truncate text-muted-foreground">
                        {guest.email}
                      </span>
                    ) : null}
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      className="ms-auto"
                      aria-label={`Remove ${guest.name}`}
                      onClick={(event) => {
                        const row = event.currentTarget.closest("li")
                        const next =
                          row?.nextElementSibling ?? row?.previousElementSibling
                        const target = next?.querySelector("button")
                        ;(target ?? input.current)?.focus()
                        setGuests(guests.filter((item) => item !== guest))
                        setNotice(`Removed ${guest.name}.`)
                        setScheduled(null)
                      }}
                    >
                      <XIcon aria-hidden="true" />
                    </Button>
                  </li>
                ))}
              </ul>
            ) : null}
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-end gap-3">
        <p
          aria-live="polite"
          className="me-auto flex min-w-0 items-center gap-1.5 text-muted-foreground"
        >
          {scheduled ? (
            <>
              <CircleCheckIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-success"
              />
              Scheduled
              <span className="sr-only">: {scheduled}</span>
            </>
          ) : null}
        </p>
        <Button
          type="submit"
          disabled={scheduled !== null}
          focusableWhenDisabled
        >
          Schedule meeting
        </Button>
      </CardFooter>
    </Card>
  )
}
