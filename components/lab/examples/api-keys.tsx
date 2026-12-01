"use client"

import * as React from "react"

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
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"

const start = [
  { name: "Production", prefix: "acme_live_4f9a", used: "Used today" },
  { name: "Staging", prefix: "acme_test_81c2", used: "Used Oct 13" },
]

export default function ApiKeys() {
  const [keys, setKeys] = React.useState(start)
  const [count, setCount] = React.useState(1)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>API keys</CardTitle>
        <CardAction>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setKeys([
                {
                  name: `Key ${count}`,
                  prefix: `acme_test_new${count}`,
                  used: "Never used",
                },
                ...keys,
              ])
              setCount(count + 1)
            }}
          >
            New key
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col divide-y">
          {keys.map((key) => (
            <li
              key={key.prefix}
              className="flex items-center gap-2 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-medium">
                  <span className="truncate">{key.name}</span>
                  {key.used === "Never used" ? (
                    <Badge variant="info">New</Badge>
                  ) : null}
                </p>
                <p className="truncate text-muted-foreground">
                  <code className="font-mono text-xs">{key.prefix}…</code> ·{" "}
                  {key.used}
                </p>
              </div>
              <CopyButton
                value={key.prefix}
                label={`Copy the ${key.name} key`}
              />
              <AlertDialog>
                <AlertDialogTrigger
                  render={
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label={`Revoke ${key.name}`}
                    />
                  }
                >
                  Revoke
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Revoke “{key.name}”?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Anything using this key stops working at once.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={() =>
                        setKeys(keys.filter((other) => other !== key))
                      }
                    >
                      Revoke key
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </li>
          ))}
        </ul>
        {keys.length === 0 ? (
          <p className="text-muted-foreground">No keys yet.</p>
        ) : null}
      </CardContent>
    </Card>
  )
}
