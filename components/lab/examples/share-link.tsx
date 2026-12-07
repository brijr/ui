"use client"

import * as React from "react"
import { GlobeIcon, LockIcon } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

type Access = "team" | "anyone"

export default function ShareLink({
  title = "Q3 report",
  workspace = "Acme",
  link = "https://acme.example.com/q3-report",
}: {
  title?: string
  workspace?: string
  link?: string
}) {
  const [access, setAccess] = React.useState<Access>("team")
  const notes = {
    team: `Only people in ${workspace} can open it.`,
    anyone: "Anyone with the link can open it.",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Share “{title}”</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <SegmentedControl<Access>
            aria-label="Who can open it"
            className="w-full"
            value={access}
            onValueChange={(next) => next && setAccess(next)}
          >
            <SegmentedControlItem value="team">
              <LockIcon aria-hidden="true" />
              Team
            </SegmentedControlItem>
            <SegmentedControlItem value="anyone">
              <GlobeIcon aria-hidden="true" />
              Anyone
            </SegmentedControlItem>
          </SegmentedControl>
          <Field>
            <FieldLabel>Link</FieldLabel>
            <InputGroup>
              <InputGroupInput
                readOnly
                value={link}
                onFocus={(event) => event.currentTarget.select()}
              />
              <InputGroupAddon align="inline-end">
                <CopyButton value={link} size="xs">
                  Copy
                </CopyButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldDescription aria-live="polite">
              {notes[access]}
            </FieldDescription>
          </Field>
        </div>
      </CardContent>
    </Card>
  )
}
