"use client"

import * as React from "react"
import { ArrowUpIcon, AtSignIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"

import { Case, Demo, Pattern } from "../demo"

export default function InputGroupDemo() {
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full">
          <InputGroup>
            <InputGroupInput aria-label="Find" placeholder="Find" />
            <InputGroupAddon align="inline-end">
              <Kbd>/</Kbd>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Demo>
      <Demo layout="compare" title="States" resettable>
        <div className="w-64 max-w-full">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <SearchIcon aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput defaultValue="acme" />
            </InputGroup>
          </Field>
        </div>
        <div className="w-64 max-w-full">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <SearchIcon aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput readOnly defaultValue="acme" />
            </InputGroup>
          </Field>
        </div>
        <div className="w-64 max-w-full">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <InputGroup>
              <InputGroupInput defaultValue="acme" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <FieldError>That domain is taken.</FieldError>
          </Field>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Inline addons"
          note="Press an addon to focus the control."
        >
          <Case label="icon" className="w-64">
            <InputGroup>
              <InputGroupAddon>
                <SearchIcon aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput aria-label="Search" placeholder="Search" />
            </InputGroup>
          </Case>

          <Case label="text on both sides" className="w-64">
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput aria-label="Subdomain" placeholder="acme" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Case>
          <Case label="Spinner" className="w-64">
            <InputGroup>
              <InputGroupInput aria-label="Handle" defaultValue="hollis" />
              <InputGroupAddon align="inline-end">
                <Spinner aria-label="Checking the handle" />
              </InputGroupAddon>
            </InputGroup>
          </Case>
          <Case label="InputGroupButton" className="w-64">
            <InputGroup>
              <InputGroupInput aria-label="Code" placeholder="Promo code" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton variant="secondary">Apply</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Case>
          <Case label="InputGroupButton · icon-xs" className="w-64">
            <InputGroup>
              <InputGroupAddon>
                <InputGroupButton size="icon-xs" aria-label="Choose a person">
                  <AtSignIcon />
                </InputGroupButton>
              </InputGroupAddon>
              <InputGroupInput aria-label="Person" placeholder="Name" />
            </InputGroup>
          </Case>
        </Pattern>
        <Pattern
          title="Textarea and block addons"
          layout="stack"
          note="Paste a few lines to see the bottom row follow the text."
        >
          <Case label="block-end" className="w-full max-w-md">
            <InputGroup>
              <InputGroupTextarea
                aria-label="Comment"
                placeholder="Write a comment"
              />
              <InputGroupAddon align="block-end">
                <InputGroupText>0 of 280</InputGroupText>
                <InputGroupButton
                  variant="default"
                  size="icon-xs"
                  aria-label="Post"
                  className="ms-auto"
                >
                  <ArrowUpIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Case>
          <Case label="block-start" className="w-full max-w-md">
            <InputGroup>
              <InputGroupAddon align="block-start">
                <InputGroupText>query.sql</InputGroupText>
              </InputGroupAddon>
              <InputGroupTextarea
                aria-label="Query"
                defaultValue="select * from invoices"
              />
            </InputGroup>
          </Case>
          <Case label="textarea alone" className="w-full max-w-md">
            <InputGroup>
              <InputGroupTextarea aria-label="Note" placeholder="Add a note" />
            </InputGroup>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-sm flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(String(new FormData(event.currentTarget).get("site")))
            }}
          >
            <Field name="site" className="w-full">
              <FieldLabel>Site</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>https://</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput required />
              </InputGroup>
              <FieldDescription>Without the https:// part.</FieldDescription>
              <FieldError match="valueMissing">Enter your site.</FieldError>
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Save
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
              <output className="text-sm text-muted-foreground">
                {sent ? `Submitted ${sent}.` : null}
              </output>
            </div>
          </form>
        </Pattern>
        <Pattern
          title="Long text"
          note="Text beside the control takes at most half the box and truncates past that. Hover it for the whole text."
        >
          <Case label="long prefix · narrow" className="w-64">
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>
                  northwind-industries.example.com/workspaces/
                </InputGroupText>
              </InputGroupAddon>
              <InputGroupInput aria-label="Workspace" defaultValue="acme" />
            </InputGroup>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
