"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const roles = [
  { value: "member", label: "Member" },
  { value: "admin", label: "Admin" },
]

export default function InvitePeople() {
  const [email, setEmail] = React.useState("")
  const [role, setRole] = React.useState("member")
  const [invites, setInvites] = React.useState([
    { email: "theo@example.com", role: "member" },
  ])
  const taken = invites.some((invite) => invite.email === email.trim())

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Invite people</CardTitle>
        <CardDescription>
          They get an email with a link to join.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (taken) return
              setInvites([...invites, { email: email.trim(), role }])
              setEmail("")
            }}
          >
            <Field name="email" invalid={taken || undefined}>
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                required
                autoComplete="off"
                placeholder="name@example.com"
                value={email}
                onValueChange={(next) => setEmail(next)}
              />
              {taken ? (
                <FieldError>They already have an invite.</FieldError>
              ) : (
                <FieldError match="typeMismatch">
                  Enter a full email address.
                </FieldError>
              )}
            </Field>
            <div className="flex gap-2">
              <Select
                items={roles}
                value={role}
                onValueChange={(next) => next && setRole(next)}
              >
                <SelectTrigger aria-label="Role" className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button type="submit">Send invite</Button>
            </div>
          </form>
          {invites.length > 0 ? (
            <ul aria-label="Pending invites" className="flex flex-col gap-1">
              {invites.map((invite) => (
                <li key={invite.email} className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate">
                    {invite.email}
                  </span>
                  <span className="text-muted-foreground capitalize">
                    {invite.role}
                  </span>
                  <Button
                    size="xs"
                    variant="ghost"
                    aria-label={`Cancel invite to ${invite.email}`}
                    onClick={() =>
                      setInvites(invites.filter((item) => item !== invite))
                    }
                  >
                    Cancel
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No pending invites.</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
