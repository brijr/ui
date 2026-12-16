"use client"

import * as React from "react"

import {
  AlertDialog,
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
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function DeleteProject({
  name = "billing-portal",
}: {
  name?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [typed, setTyped] = React.useState("")
  const [deleted, setDeleted] = React.useState(false)

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Delete project</CardTitle>
        <CardDescription aria-live="polite">
          {deleted
            ? `${name} was deleted.`
            : "Its files, keys and history are deleted for everyone."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AlertDialog
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            if (next) setTyped("")
          }}
        >
          <AlertDialogTrigger
            disabled={deleted}
            focusableWhenDisabled
            render={<Button variant="destructive" />}
          >
            Delete project
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete {name}?</AlertDialogTitle>
              <AlertDialogDescription>
                You can’t undo this.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <form
              className="contents"
              onSubmit={(event) => {
                event.preventDefault()
                setDeleted(true)
                setOpen(false)
              }}
            >
              <Field>
                <FieldLabel>Type {name} to confirm</FieldLabel>
                <Input
                  data-autofocus=""
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={typed}
                  onValueChange={(next) => setTyped(next)}
                />
              </Field>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button
                  type="submit"
                  variant="destructive"
                  disabled={typed !== name}
                >
                  Delete project
                </Button>
              </AlertDialogFooter>
            </form>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  )
}
