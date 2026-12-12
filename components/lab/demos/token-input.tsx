"use client"

import * as React from "react"
import { FileIcon, UserIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {
  TokenInput,
  TokenInputEditor,
  TokenInputMenu,
  TokenInputMenuContent,
  TokenInputMenuEmpty,
  TokenInputMenuItem,
  TokenInputMenuItemIcon,
  TokenInputMenuList,
  TokenInputToken,
  TokenInputTokenRemove,
  createTokenInputController,
  toText,
  type Token,
  type TokenInputValue,
} from "@/components/ui/token-input"

import { Case, Demo, Pattern } from "../demo"

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
  { value: "tomasz", label: "Tomasz Wójcik" },
]

const files = [
  { value: "src/app.tsx", label: "app.tsx", keywords: ["src"] },
  { value: "src/routes.ts", label: "routes.ts", keywords: ["src"] },
  { value: "src/styles.css", label: "styles.css", keywords: ["src"] },
  { value: "README.md", label: "README.md" },
  { value: "package.json", label: "package.json" },
]

const draft: TokenInputValue = [
  "Ask ",
  { type: "mention", value: "ines", label: "Inès Moreau" },
  " to review ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " before Friday.",
]

const attachments: TokenInputValue = [
  "Compare ",
  { type: "file", value: "src/routes.ts", label: "routes.ts" },
  " with ",
]

const mentions = [{ char: "@", type: "mention", items: people }]

function renderTyped(token: Token) {
  return (
    <TokenInputToken variant={token.type === "file" ? "outline" : "secondary"}>
      {token.type === "file" ? (
        <FileIcon aria-hidden="true" />
      ) : (
        <UserIcon aria-hidden="true" />
      )}
      <span>{token.label}</span>
      <TokenInputTokenRemove />
    </TokenInputToken>
  )
}

export default function TokenInputDemo() {
  const [value, setValue] = React.useState<TokenInputValue>(draft)
  const [controller] = React.useState(createTokenInputController)
  const [sent, setSent] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-full max-w-md">
          <Field className="w-full">
            <FieldLabel>Message</FieldLabel>
            <TokenInput>
              <TokenInputEditor placeholder="Type @ to mention someone…" />
              <TokenInputMenu triggers={mentions} />
            </TokenInput>
            <FieldDescription>Mentioned people get an email.</FieldDescription>
          </Field>
        </div>
      </Demo>
      <Demo title="States" layout="compare">
        <Case label="disabled" className="w-full max-w-md">
          <Field disabled className="w-full">
            <FieldLabel>Disabled</FieldLabel>
            <TokenInput defaultValue={draft} />
          </Field>
        </Case>
        <Case label="readOnly" className="w-full max-w-md">
          <Field className="w-full">
            <FieldLabel>Read only</FieldLabel>
            <TokenInput readOnly defaultValue={draft} />
          </Field>
        </Case>
        <Case label="invalid" className="w-full max-w-md">
          <Field invalid className="w-full">
            <FieldLabel>Invalid</FieldLabel>
            <TokenInput defaultValue={draft}>
              <TokenInputEditor />
              <TokenInputMenu triggers={mentions} />
            </TokenInput>
            <FieldError>Mention someone on the team.</FieldError>
          </Field>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="In a Field"
          note="Type @ and choose a person with Enter or tap a 44px suggestion. Fill a second line, then remove a token with Backspace or ×."
        >
          <Case
            label="two triggers · icons · empty"
            className="w-full max-w-md"
          >
            <Field className="w-full">
              <FieldLabel>Prompt</FieldLabel>
              <TokenInput defaultValue={draft} renderToken={renderTyped}>
                <TokenInputEditor data-token-icons="" />
                <TokenInputMenu
                  triggers={[
                    { char: "@", type: "mention", items: people },
                    { char: "#", type: "file", items: files },
                  ]}
                >
                  <TokenInputMenuContent>
                    <TokenInputMenuEmpty>No matches.</TokenInputMenuEmpty>
                    <TokenInputMenuList>
                      {(state) =>
                        (state.items as { value: string; label: string }[]).map(
                          (item) => (
                            <TokenInputMenuItem
                              key={item.value}
                              value={item.value}
                              label={item.label}
                            >
                              <TokenInputMenuItemIcon>
                                {state.trigger === "#" ? (
                                  <FileIcon aria-hidden="true" />
                                ) : (
                                  <UserIcon aria-hidden="true" />
                                )}
                              </TokenInputMenuItemIcon>
                              {item.label}
                            </TokenInputMenuItem>
                          )
                        )
                      }
                    </TokenInputMenuList>
                  </TokenInputMenuContent>
                </TokenInputMenu>
              </TokenInput>
              <FieldDescription>@ for people, # for files.</FieldDescription>
            </Field>
          </Case>
        </Pattern>
        <Pattern
          title="Tokens"
          note="Chips take a Badge's variant. A pending token loads; an unresolved one needs someone to choose."
        >
          <Case
            label="variants · pending · unresolved"
            className="w-full max-w-md"
          >
            <Field className="w-full">
              <FieldLabel>Chips</FieldLabel>
              <TokenInput
                defaultValue={[
                  { type: "tag", value: "a", label: "secondary" },
                  " ",
                  { type: "outline", value: "b", label: "outline" },
                  " ",
                  { type: "default", value: "c", label: "default" },
                  " ",
                  { type: "info", value: "d", label: "info" },
                  " ",
                  {
                    type: "file",
                    value: "e",
                    label: "uploading.png",
                    status: "pending",
                  },
                  " ",
                  {
                    type: "mention",
                    value: "f",
                    label: "@sam",
                    status: "unresolved",
                  },
                ]}
                renderToken={(token) => (
                  <TokenInputToken
                    variant={
                      token.type === "outline" ||
                      token.type === "default" ||
                      token.type === "info"
                        ? token.type
                        : "secondary"
                    }
                  >
                    <span>{token.label}</span>
                    <TokenInputTokenRemove />
                  </TokenInputToken>
                )}
              />
            </Field>
          </Case>
          <Case label='tokenDeletion="select"' className="w-full max-w-md">
            <Field className="w-full">
              <FieldLabel>Select first</FieldLabel>
              <TokenInput tokenDeletion="select" defaultValue={draft}>
                <TokenInputEditor />
                <TokenInputMenu triggers={mentions} />
              </TokenInput>
              <FieldDescription>
                The first Backspace selects a token, the second removes it.
              </FieldDescription>
            </Field>
          </Case>
        </Pattern>
        <Pattern title="Controlled" layout="stack">
          <Case label="value · onValueChange" className="w-full max-w-md">
            <Field className="w-full">
              <FieldLabel>Prompt</FieldLabel>
              <TokenInput value={value} onValueChange={setValue}>
                <TokenInputEditor />
                <TokenInputMenu triggers={mentions} />
              </TokenInput>
              <FieldDescription>
                <code className="font-mono break-all">{toText(value)}</code>
              </FieldDescription>
            </Field>
          </Case>
          <Case label="controller" className="w-full max-w-md">
            <Field className="w-full">
              <FieldLabel>Attachments</FieldLabel>
              <TokenInput
                controller={controller}
                defaultValue={attachments}
                renderToken={renderTyped}
              >
                <TokenInputEditor data-token-icons="" />
              </TokenInput>
            </Field>
            <div
              className="flex gap-2"
              onMouseDown={(event) => event.preventDefault()}
            >
              <Button
                size="xs"
                variant="outline"
                onClick={() =>
                  controller.insert(
                    {
                      type: "file",
                      value: "package.json",
                      label: "package.json",
                    },
                    {
                      at: "end",
                      resolve: new Promise<void>((resolve) =>
                        setTimeout(resolve, 800)
                      ),
                    }
                  )
                }
              >
                Attach file
              </Button>
              <Button
                size="xs"
                variant="outline"
                onClick={() => controller.undo()}
              >
                Undo
              </Button>
              <Button
                size="xs"
                variant="ghost"
                onClick={() => controller.clear()}
              >
                Clear
              </Button>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Form">
          <form
            className="flex w-full max-w-md flex-col items-start gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              const data = new FormData(event.currentTarget)
              setSent(`Submitted ${data.get("message")}`)
            }}
            onReset={() => setSent("")}
          >
            <Field name="message" className="w-full">
              <FieldLabel>Message</FieldLabel>
              <TokenInput required defaultValue={draft}>
                <TokenInputEditor />
                <TokenInputMenu triggers={mentions} />
              </TokenInput>
              <FieldDescription>
                It submits as text, each token as [@label](type:value).
              </FieldDescription>
              <FieldError match="valueMissing">Write a message.</FieldError>
            </Field>
            <div className="flex items-center gap-2">
              <Button type="submit" size="sm">
                Send
              </Button>
              <Button type="reset" size="sm" variant="outline">
                Reset
              </Button>
            </div>
            <output className="text-sm break-all text-muted-foreground">
              {sent}
            </output>
          </form>
        </Pattern>
        <Pattern
          title="Long tokens"
          note="A long token truncates, and keeps its × in view."
        >
          <Case label="long labels · narrow" className="w-72">
            <TokenInput
              defaultValue={[
                "Send ",
                {
                  type: "file",
                  value: "deck",
                  label: "Q3 Board Deck — FINAL (revised) v12 [approved].pdf",
                },
                " to ",
                {
                  type: "mention",
                  value: "bart",
                  label:
                    "bartholomew.fitzgerald@northwind-industries.example.com",
                },
              ]}
            >
              <TokenInputEditor aria-label="Long tokens" />
            </TokenInput>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
