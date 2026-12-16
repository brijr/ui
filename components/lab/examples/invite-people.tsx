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

const defaultRoles = [
  { value: "member", label: "Member" },
  { value: "admin", label: "Admin" },
]

type Invite = { email: string; role: string }

export default function InvitePeople({
  roles = defaultRoles,
  invites: initialInvites = [{ email: "lena@example.com", role: "member" }],
}: {
  roles?: { value: string; label: string }[]
  invites?: Invite[]
}) {
  const [taken, setTaken] = React.useState(false)
  const [invites, setInvites] = React.useState(initialInvites)
  const input = React.useRef<HTMLInputElement>(null)
  const pending = React.useId()
  const roleLabel = (role: string) =>
    roles.find(({ value }) => value === role)?.label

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
              const form = event.currentTarget
              const data = new FormData(form)
              const email = String(data.get("email")).toLowerCase()
              if (invites.some((invite) => invite.email === email)) {
                setTaken(true)
                return
              }
              setInvites([
                ...invites,
                { email, role: String(data.get("role")) },
              ])
              form.reset()
            }}
          >
            <Field name="email" invalid={taken || undefined}>
              <FieldLabel>Email</FieldLabel>
              <Input
                ref={input}
                type="email"
                required
                autoComplete="off"
                placeholder="name@example.com"
                onValueChange={() => setTaken(false)}
              />
              {taken ? (
                <FieldError>They already have an invite.</FieldError>
              ) : (
                <>
                  <FieldError match="valueMissing">Enter an email.</FieldError>
                  <FieldError match="typeMismatch">
                    Enter a full email address.
                  </FieldError>
                </>
              )}
            </Field>
            <div className="flex gap-2">
              <Select name="role" items={roles} defaultValue="member">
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
          <div className="flex flex-col gap-1">
            <h4 id={pending} aria-live="polite">
              {invites.length > 0
                ? `${invites.length} pending`
                : "No pending invites"}
            </h4>
            {invites.length > 0 ? (
              <ul aria-labelledby={pending} className="flex flex-col gap-1">
                {invites.map((invite) => (
                  <li
                    key={invite.email}
                    className="flex flex-wrap items-center gap-x-2"
                  >
                    {/* The address wraps, since two often differ only past a cut,
                        and takes a line of its own when the role and button
                        don't fit beside it. The role truncates rather than
                        leave its button. */}
                    <span className="min-w-0 grow wrap-anywhere">
                      {invite.email}
                    </span>
                    <div className="ms-auto flex min-w-0 items-center gap-2">
                      <span
                        className="truncate text-muted-foreground"
                        title={roleLabel(invite.role)}
                      >
                        {roleLabel(invite.role)}
                      </span>
                      <Button
                        size="xs"
                        variant="ghost"
                        aria-label={`Cancel invite to ${invite.email}`}
                        onClick={(event) => {
                          const row = event.currentTarget.closest("li")
                          const next =
                            row?.nextElementSibling ??
                            row?.previousElementSibling
                          const target = next?.querySelector("button")
                          ;(target ?? input.current)?.focus()
                          setInvites(invites.filter((item) => item !== invite))
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
