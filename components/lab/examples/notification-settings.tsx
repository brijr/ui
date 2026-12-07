"use client"

import * as React from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

const defaultSettings = [
  {
    name: "payments",
    label: "Payments",
    description: "When an invoice is paid or a card is declined.",
    on: true,
  },
  {
    name: "mentions",
    label: "Mentions",
    description: "When someone writes to you in a comment.",
    on: true,
  },
  {
    name: "digest",
    label: "Weekly summary",
    description: "Every Monday at 9 AM.",
    on: false,
  },
]

type Setting = {
  name: string
  label: string
  description: string
  on: boolean
}

export default function NotificationSettings({
  settings = defaultSettings,
  email = "hollis@example.com",
}: {
  settings?: Setting[]
  email?: string
}) {
  const [paused, setPaused] = React.useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Email notifications</CardTitle>
        <CardDescription>Sent to {email}.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {settings.map((setting) => (
            <Field
              key={setting.name}
              name={setting.name}
              orientation="horizontal"
              disabled={paused}
            >
              <FieldContent>
                <FieldLabel>{setting.label}</FieldLabel>
                <FieldDescription>{setting.description}</FieldDescription>
              </FieldContent>
              <Switch defaultChecked={setting.on} />
            </Field>
          ))}
          <div className="border-t pt-4">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel>Pause all email</FieldLabel>
              </FieldContent>
              <Switch
                checked={paused}
                onCheckedChange={(next) => setPaused(next)}
              />
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
