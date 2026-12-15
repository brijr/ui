"use client"

import * as React from "react"
import { DownloadIcon, TriangleAlertIcon } from "lucide-react"

import { Alert, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"

const issued = [
  "7f3a2-c91e4",
  "b04d8-6e2f1",
  "52c9a-0d7b3",
  "e8f16-4a3c9",
  "1d7b5-93e0a",
  "a62c0-f58d2",
  "39e4f-b1c76",
  "c5a08-27d4e",
]

// A server makes the real codes and stores only their hashes.
function newCodes() {
  const bytes = crypto.getRandomValues(new Uint8Array(40))
  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("")
  return Array.from({ length: 8 }, (_, index) => {
    const code = hex.slice(index * 10, index * 10 + 10)
    return `${code.slice(0, 5)}-${code.slice(5)}`
  })
}

export default function RecoveryCodes({
  initialCodes = issued,
}: {
  initialCodes?: string[]
}) {
  const [codes, setCodes] = React.useState(initialCodes)
  const [replaced, setReplaced] = React.useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Recovery codes</CardTitle>
        <CardDescription aria-live="polite">
          {replaced
            ? "Your old codes no longer work."
            : "For when you lose your phone."}
        </CardDescription>
        <CardAction>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" size="sm" />}>
              Generate new codes
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Generate new codes?</AlertDialogTitle>
                <AlertDialogDescription>
                  The codes you have now stop working at once.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    setCodes(newCodes())
                    setReplaced(true)
                  }}
                >
                  Generate new codes
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {/* A standing note, not news, so it drops the alert role. */}
          <Alert variant="warning" role={undefined}>
            <TriangleAlertIcon aria-hidden="true" />
            <AlertTitle>
              Each code works once. Keep them somewhere safe.
            </AlertTitle>
          </Alert>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-sm">
            {codes.map((code, index) => (
              <li key={index} className="select-all">
                {code}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <CopyButton value={codes.join("\n")} variant="outline" size="sm">
          Copy all
        </CopyButton>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const file = new Blob([`${codes.join("\n")}\n`], {
              type: "text/plain",
            })
            const link = document.createElement("a")
            link.href = URL.createObjectURL(file)
            link.download = "acme-recovery-codes.txt"
            link.click()
            setTimeout(() => URL.revokeObjectURL(link.href))
          }}
        >
          <DownloadIcon data-icon="inline-start" />
          Download
        </Button>
      </CardFooter>
    </Card>
  )
}
