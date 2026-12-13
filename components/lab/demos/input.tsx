"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Case, Demo, Pattern } from "../demo"
import { FieldStates } from "../state-table"

const types = ["text", "email", "password", "number", "search", "date"] as const

export default function InputDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full max-w-sm flex-col gap-1.5">
          <Label htmlFor="input-demo-name">Display name</Label>
          <Input id="input-demo-name" defaultValue="Ada Lovelace" />
        </div>
      </Demo>
      <Demo title="States" layout="stack" resettable>
        <FieldStates
          rows={[
            {
              name: "Default",
              empty: <Input aria-label="Empty" placeholder="you@example.com" />,
              filled: (
                <Input aria-label="Filled" defaultValue="ada@example.com" />
              ),
            },
            {
              name: "Invalid",
              empty: (
                <Input
                  aria-label="Invalid empty"
                  placeholder="Email required"
                  aria-invalid
                />
              ),
              filled: (
                <Input
                  aria-label="Invalid"
                  defaultValue="not-an-email"
                  aria-invalid
                />
              ),
            },
            {
              name: "Disabled",
              empty: (
                <Input
                  aria-label="Disabled empty"
                  placeholder="Unavailable"
                  disabled
                />
              ),
              filled: (
                <Input
                  aria-label="Disabled"
                  defaultValue="Can’t edit this"
                  disabled
                />
              ),
            },
            {
              name: "Read only",
              empty: (
                <Input
                  aria-label="Read only empty"
                  readOnly
                  placeholder="No value"
                />
              ),
              filled: (
                <Input
                  aria-label="Read only"
                  defaultValue="sk_live_4f9a"
                  readOnly
                />
              ),
            },
          ]}
        />
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Types">
          {types.map((type) => (
            <Case key={type} label={type} className="w-48">
              <Input aria-label={type} type={type} />
            </Case>
          ))}
          <Case label="file" className="w-64">
            <Input aria-label="file" type="file" />
          </Case>
        </Pattern>
        <Pattern
          title="Native validation"
          layout="stack"
          note="No Field and no aria-invalid. Press Subscribe with the field empty, or type half an address and leave it: the browser marks it :user-invalid and it turns red."
        >
          <form
            id="input-demo-native"
            className="flex w-full max-w-sm items-start gap-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <Input
              aria-label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </Pattern>
        <Pattern title="With label" layout="stack">
          <div className="flex w-full max-w-sm flex-col gap-1.5">
            <Label htmlFor="input-demo-email">Email</Label>
            <Input
              id="input-demo-email"
              type="email"
              defaultValue="not-an-email"
              aria-invalid
              aria-describedby="input-demo-email-error"
            />
            <p id="input-demo-email-error" className="text-xs text-destructive">
              Enter a valid email address.
            </p>
          </div>
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="long value" className="w-full max-w-sm">
            <Input
              aria-label="Long value"
              defaultValue="https://example.com/a/very/long/path/that/runs/past/the/edge/of/the/field"
            />
          </Case>
          <Case label="narrow" className="w-24">
            <Input aria-label="Narrow" defaultValue="42" />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
