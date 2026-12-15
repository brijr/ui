"use client"

import { CircleDashedIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxItemIcon,
  ComboboxItemText,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxPopup,
} from "@/components/ui/combobox"
import { Field, FieldLabel } from "@/components/ui/field"

type Person = { id: string; name: string }

type Issue = { key: string; title: string; assignee: string | null }

const team: Person[] = [
  { id: "hollis", name: "Hollis Grant" },
  { id: "ines", name: "Ines Duarte" },
  { id: "theo", name: "Theo Park" },
  { id: "lena", name: "Lena Ortiz" },
  { id: "marta", name: "Marta Silva" },
]

const bug: Issue = {
  key: "BR-231",
  title: "Fix export on Safari",
  assignee: "theo",
}

// The option for no one. People are told apart by their ID.
const nobody = "unassigned"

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

function Who({ person }: { person?: Person }) {
  return person ? (
    <>
      <Avatar className="size-6">
        <AvatarFallback aria-hidden="true">
          {initials(person.name) || undefined}
        </AvatarFallback>
      </Avatar>
      <span className="truncate">{person.name}</span>
    </>
  ) : (
    <>
      <CircleDashedIcon aria-hidden="true" className="size-6 shrink-0" />
      <span className="truncate text-muted-foreground">Unassigned</span>
    </>
  )
}

export default function Assign({
  issue = bug,
  people = team,
}: {
  issue?: Issue
  people?: Person[]
}) {
  const popup = useComboboxPopup()
  const find = (id: unknown) => people.find((person) => person.id === id)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>{issue.title}</CardTitle>
        <CardDescription>{issue.key}</CardDescription>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldLabel>Assignee</FieldLabel>
          <Combobox
            defaultValue={issue.assignee ?? nobody}
            itemToLabel={(id: string) => find(id)?.name ?? "Unassigned"}
            {...popup.root}
          >
            <ComboboxTrigger {...popup.trigger} className="w-full">
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <ComboboxValue>
                  {(state) => <Who person={find(state.value)} />}
                </ComboboxValue>
              </span>
            </ComboboxTrigger>
            <ComboboxContent {...popup.content}>
              <ComboboxSearch
                aria-label="Search people"
                placeholder="Search people"
              />
              <ComboboxEmpty>No one by that name.</ComboboxEmpty>
              <ComboboxList>
                <ComboboxItem value={nobody} label="Unassigned">
                  <ComboboxItemIcon>
                    <CircleDashedIcon className="size-6" />
                  </ComboboxItemIcon>
                  <ComboboxItemText />
                </ComboboxItem>
                {people.map((person) => (
                  <ComboboxItem
                    key={person.id}
                    value={person.id}
                    label={person.name}
                  >
                    <ComboboxItemIcon>
                      <Avatar className="size-6">
                        <AvatarFallback>
                          {initials(person.name) || undefined}
                        </AvatarFallback>
                      </Avatar>
                    </ComboboxItemIcon>
                    <ComboboxItemText />
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
      </CardContent>
    </Card>
  )
}
