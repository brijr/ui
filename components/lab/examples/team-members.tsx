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

const people = [
  { name: "Hollis Grant", email: "hollis@example.com", role: "Owner" },
  { name: "Ines Duarte", email: "ines@example.com", role: "Admin" },
  { name: "Theo Park", email: "theo@example.com", role: "Member" },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")

// The toast needs an OverlayHost on the page.
export default function TeamMembers() {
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
        <ul className="flex flex-col gap-3">
          {members.map(({ name, email, role }) => (
            <li key={email} className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback aria-hidden="true">
                  {initials(name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{name}</p>
                <p className="truncate text-muted-foreground">{email}</p>
              </div>
              <Badge variant={role === "Owner" ? "secondary" : "outline"}>
                {role}
              </Badge>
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
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
