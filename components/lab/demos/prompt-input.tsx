"use client"

import * as React from "react"
import { GlobeIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  PromptInput,
  PromptInputAttach,
  PromptInputAttachments,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  type PromptInputStatus,
} from "@/components/ui/prompt-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Toggle } from "@/components/ui/toggle"

import { Case, Demo, Pattern } from "../demo"

const statuses: PromptInputStatus[] = [
  "ready",
  "submitted",
  "streaming",
  "error",
]

const sample = [
  new File(["x"], "invoice-1042.pdf"),
  new File(["x"], "notes.md"),
]

const models = [
  { value: "fast", label: "Fast" },
  { value: "deep", label: "Deep" },
]

const failureMessage = "Not sent. Check your connection and try again."

export default function PromptInputDemo() {
  const [receipt, setReceipt] = React.useState("")
  const [sent, setSent] = React.useState("")
  const [history, setHistory] = React.useState(["How much am I owed?"])
  const [files, setFiles] = React.useState(sample)
  const [status, setStatus] = React.useState<PromptInputStatus>("ready")
  const [failed, setFailed] = React.useState("")
  const [rejected, setRejected] = React.useState("")

  return (
    <>
      <Demo title="Example" preview="paper">
        <div className="w-full max-w-xl">
          <PromptInput
            attachments
            onSubmit={({ text, files }) => {
              setReceipt(
                [text, ...files.map((file) => file.name)]
                  .filter(Boolean)
                  .join(" · ")
              )
            }}
          />
          <output className="mt-3 block truncate text-sm text-muted-foreground">
            {receipt
              ? "Local preview · " + receipt
              : "Try a prompt. Nothing is sent."}
          </output>
        </div>
      </Demo>
      <Demo
        title="Default"
        layout="stack"
        note="Enter sends and Shift+Enter adds a line. On a touch keyboard Enter adds a line. ArrowUp brings back what you sent."
      >
        <Case label="history" className="w-full max-w-xl">
          <PromptInput
            history={history}
            onSubmit={({ text }) => {
              setSent(text)
              setHistory((list) => [...list, text])
            }}
          />
          <output className="text-sm text-muted-foreground">
            {sent ? `Sent: ${sent}` : null}
          </output>
        </Case>
        <Case label="send, then stop" className="w-full max-w-xl">
          <PromptInput
            status={status}
            onSubmit={() => setStatus("streaming")}
            onStop={() => setStatus("ready")}
          />
        </Case>
        <Case
          label="not sent · only the latest draft returns"
          className="w-full max-w-xl"
        >
          <PromptInput
            onSubmit={async () => {
              setFailed("")
              await new Promise((resolve) => setTimeout(resolve, 600))
              setFailed(failureMessage)
              return false
            }}
          />
          <div className="grid text-sm text-destructive">
            <span aria-hidden className="invisible col-start-1 row-start-1">
              {failureMessage}
            </span>
            <output className="col-start-1 row-start-1">{failed}</output>
          </div>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Attachments"
          layout="stack"
          note="Drop, paste or choose files. Remove an attachment to move the message and its controls up together."
        >
          <Case label="limits · onReject" className="w-full max-w-xl">
            <PromptInput
              attachments={{
                accept: ".pdf",
                maxSize: 1_000_000,
                onReject: (list) =>
                  setRejected(
                    list.map(({ file }) => file.name).join(", ") +
                      " can’t be added. Choose PDFs under 1 MB."
                  ),
              }}
              onFilesChange={() => setRejected("")}
            />
            <output className="text-sm text-destructive">{rejected}</output>
          </Case>
          <Case label="with files" className="w-full max-w-xl">
            <PromptInput
              attachments={{ maxFiles: 4 }}
              files={files}
              onFilesChange={setFiles}
            />
          </Case>
        </Pattern>
        <Pattern title="Parts" layout="stack">
          <Case label="tools" className="w-full max-w-xl">
            <PromptInput attachments>
              <PromptInputAttachments />
              <PromptInputTextarea placeholder="Ask about your invoices…" />
              <PromptInputFooter>
                <PromptInputTools>
                  <PromptInputAttach />
                  <Toggle size="sm" aria-label="Search the web">
                    <GlobeIcon />
                    Search
                  </Toggle>
                  <Select defaultValue="fast" items={models}>
                    <SelectTrigger size="sm" aria-label="Model">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {models.map((model) => (
                        <SelectItem key={model.value} value={model.value}>
                          {model.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </PromptInputTools>
                <PromptInputSubmit />
              </PromptInputFooter>
            </PromptInput>
          </Case>
          <Case label="PromptInputSubmit · text" className="w-full max-w-xl">
            <PromptInput>
              <PromptInputTextarea
                aria-label="Task"
                placeholder="Describe the task…"
              />
              <PromptInputFooter>
                <span className="ps-2 text-xs text-muted-foreground">
                  Runs on your plan
                </span>
                <PromptInputSubmit size="sm">Start task</PromptInputSubmit>
              </PromptInputFooter>
            </PromptInput>
          </Case>
          <Case
            label="PromptInputSubmit · text · streaming"
            className="w-full max-w-xl"
          >
            <PromptInput status="streaming" onStop={() => {}}>
              <PromptInputTextarea aria-label="Task" />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit size="sm" stopLabel="Stop task">
                  Start task
                </PromptInputSubmit>
              </PromptInputFooter>
            </PromptInput>
          </Case>
          <Case
            label="PromptInputSubmit · text · no onStop"
            className="w-full max-w-xl"
          >
            <PromptInput status="submitted">
              <PromptInputTextarea aria-label="Task" />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit size="sm">Start task</PromptInputSubmit>
              </PromptInputFooter>
            </PromptInput>
          </Case>
          <Case label="sendLabel" className="w-full max-w-xl">
            <PromptInput defaultValue="How much am I owed?">
              <PromptInputTextarea />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit sendLabel="Ask" />
              </PromptInputFooter>
            </PromptInput>
          </Case>
        </Pattern>
        <Pattern title="States" layout="stack">
          {statuses.map((name) => (
            <Case key={name} label={name} className="w-full max-w-xl">
              <PromptInput
                status={name}
                defaultValue="How much am I owed?"
                onStop={() => {}}
              />
            </Case>
          ))}
          <Case label="streaming · no onStop" className="w-full max-w-xl">
            <PromptInput status="streaming" />
          </Case>
          <Case label="disabled" className="w-full max-w-xl">
            <PromptInput disabled attachments defaultValue="Not now" />
          </Case>
          <Case label="in a Dialog · press its empty space">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                Ask
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Ask about this invoice</DialogTitle>
                </DialogHeader>
                <PromptInput />
              </DialogContent>
            </Dialog>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
