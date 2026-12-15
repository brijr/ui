"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"

type Permission = { id: string; label: string }

const roles = ["Admin", "Member"] as const

type Role = (typeof roles)[number]

/** The permissions each editable role has. Owners have all of them. */
export type Grants = Record<Role, string[]>

const actions: Permission[] = [
  { id: "view", label: "View projects" },
  { id: "edit", label: "Edit projects" },
  { id: "invite", label: "Invite people" },
  { id: "billing", label: "Manage billing" },
  { id: "delete", label: "Delete projects" },
]

const current: Grants = {
  Admin: ["view", "edit", "invite", "billing"],
  Member: ["view", "edit"],
}

const same = (a: string[], b: string[]) =>
  a.length === b.length && a.every((id) => b.includes(id))

// “Invite people” reads as “Admin can invite people”.
const sentence = (role: string, label: string) =>
  `${role} can ${label.charAt(0).toLocaleLowerCase("en-US")}${label.slice(1)}`

export default function Roles({
  permissions = actions,
  grants = current,
}: {
  permissions?: Permission[]
  grants?: Grants
}) {
  const title = React.useId()
  const [saved, setSaved] = React.useState(grants)
  const [draft, setDraft] = React.useState(grants)
  const [status, setStatus] = React.useState<"saved" | "reset" | null>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const dirty = roles.some((role) => !same(draft[role], saved[role]))

  function toggle(role: Role, id: string, on: boolean) {
    setDraft({
      ...draft,
      [role]: on
        ? [...draft[role], id]
        : draft[role].filter((other) => other !== id),
    })
    setStatus(null)
  }

  function show(next: "saved" | "reset") {
    setStatus(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(null), 2000)
  }

  return (
    <Card
      render={
        <form
          onSubmit={(event) => {
            event.preventDefault()
            // Enter on a checkbox submits past the disabled button.
            if (!dirty) return
            setSaved(draft)
            show("saved")
          }}
        />
      }
    >
      <CardHeader>
        <CardTitle render={<h3 id={title} />}>Roles</CardTitle>
        <CardDescription>Owners can always do everything.</CardDescription>
      </CardHeader>
      <CardContent>
        <table aria-labelledby={title} className="w-full">
          <thead>
            <tr className="border-b">
              <th scope="col" className="pb-2">
                <span className="sr-only">Permission</span>
              </th>
              {["Owner", ...roles].map((role) => (
                <th
                  key={role}
                  scope="col"
                  className="w-14 pb-2 font-normal text-muted-foreground"
                >
                  {role}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <th
                  scope="row"
                  className="py-2.5 pe-2 text-start font-normal wrap-break-word pointer-coarse:py-4"
                >
                  {permission.label}
                </th>
                <td>
                  <Checkbox
                    checked
                    readOnly
                    aria-label={sentence("Owner", permission.label)}
                    className="mx-auto"
                  />
                </td>
                {roles.map((role) => (
                  <td key={role}>
                    <Checkbox
                      checked={draft[role].includes(permission.id)}
                      onCheckedChange={(on) =>
                        toggle(role, permission.id, on === true)
                      }
                      aria-label={sentence(role, permission.label)}
                      className="mx-auto"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <span
          aria-live="polite"
          className="me-1 flex items-center gap-1.5 text-muted-foreground"
        >
          {status === "saved" ? (
            <>
              <CheckIcon aria-hidden="true" className="size-4 text-success" />
              Saved
            </>
          ) : status === "reset" ? (
            <span className="sr-only">Changes discarded</span>
          ) : null}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!dirty}
          focusableWhenDisabled
          onClick={() => {
            setDraft(saved)
            show("reset")
          }}
        >
          Reset
        </Button>
        <Button type="submit" size="sm" disabled={!dirty} focusableWhenDisabled>
          Save changes
        </Button>
      </CardFooter>
    </Card>
  )
}
