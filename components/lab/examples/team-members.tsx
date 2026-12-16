"use client"

import * as React from "react"
import { MoreHorizontalIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"

type Member = { name: string; email: string; role: string }

const team: Member[] = [
  { name: "Hollis Grant", email: "hollis@example.com", role: "Owner" },
  { name: "Ines Duarte", email: "ines@example.com", role: "Admin" },
  { name: "Theo Park", email: "theo@example.com", role: "Member" },
]

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" })

// The first letter of the first and last words, skipping emoji and suffixes,
// so "Christopher Alexander Montgomery III" is "CM". Letters are whole
// graphemes, so accents stay on. With no letters it's empty, and the
// fallback shows an icon.
function initials(name: string) {
  const words = name
    .split(/\s+/)
    .filter(
      (word) => /^\p{L}/u.test(word) && !/^(jr|sr|ii|iii|iv)\.?$/i.test(word)
    )
  return [words[0], words.length > 1 ? words.at(-1) : undefined]
    .map((word) => (word ? Array.from(graphemes.segment(word))[0].segment : ""))
    .join("")
    .toLocaleUpperCase()
}

// The toast needs an OverlayHost on the page.
export default function TeamMembers({ people = team }: { people?: Member[] }) {
  const [members, setMembers] = React.useState(people)

  function setRole(email: string, role: string) {
    setMembers((list) =>
      list.map((item) => (item.email === email ? { ...item, role } : item))
    )
  }

  function remove(email: string, name: string) {
    const at = members.findIndex((item) => item.email === email)
    const person = members[at]
    setMembers((list) => list.filter((item) => item.email !== email))
    toast(`${name} removed`, {
      action: {
        label: "Undo",
        onAction: () => {
          setMembers((list) => [
            ...list.slice(0, at),
            person,
            ...list.slice(at),
          ])
        },
      },
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Team</CardTitle>
      </CardHeader>
      <CardContent>
        {members.length === 0 ? (
          <p className="text-muted-foreground">No one is on the team yet.</p>
        ) : null}
        <ul className="flex flex-col gap-3">
          {members.map(({ name: given, email, role }) => {
            const name = given.trim() || email
            return (
              <li key={email} className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback aria-hidden="true">
                    {initials(given) || undefined}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="min-w-0 wrap-break-word">{name}</span>
                    <Badge variant={role === "Owner" ? "secondary" : "outline"}>
                      {role}
                    </Badge>
                  </p>
                  {name === email ? null : (
                    // An address reads left to right on any page, so a long
                    // one loses its domain, never the name before the @.
                    <p className="flex text-muted-foreground" title={email}>
                      <span dir="ltr" className="truncate">
                        {email}
                      </span>
                    </p>
                  )}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    disabled={role === "Owner"}
                    render={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Options for ${name}`}
                      />
                    }
                  >
                    <MoreHorizontalIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onSelect={() =>
                        setRole(email, role === "Admin" ? "Member" : "Admin")
                      }
                    >
                      {role === "Admin" ? "Make member" : "Make admin"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onSelect={() => remove(email, name)}
                    >
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
