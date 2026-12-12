"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { OverlayHost, confirm } from "@/components/ui/overlay-host"
import { toast } from "@/components/ui/toast"

import { Case, Demo } from "../demo"

export default function OverlayHostDemo() {
  const [answer, setAnswer] = React.useState("")

  React.useEffect(
    () => () => {
      toast.dismiss()
    },
    []
  )

  return (
    <>
      <OverlayHost toast={{ side: "bottom", align: "center" }} />

      <Demo
        title="Confirm"
        note="Mount OverlayHost once near the root. confirm() resolves true when someone agrees."
      >
        <Case label="default">
          <Button
            variant="outline"
            onClick={async () => {
              const agreed = await confirm({
                title: "Publish these changes?",
                description: "Everyone with the link sees them right away.",
                confirmLabel: "Publish",
              })
              setAnswer(agreed ? "Published." : "Canceled.")
            }}
          >
            Publish
          </Button>
        </Case>
        <Case label="destructive · then toast">
          <Button
            variant="destructive"
            onClick={async () => {
              const agreed = await confirm({
                title: "Delete Acme?",
                description:
                  "The project and its files are deleted for everyone on your team.",
                confirmLabel: "Delete project",
                variant: "destructive",
              })
              setAnswer(agreed ? "Deleted." : "Canceled.")
              if (agreed) toast.success("Acme deleted")
            }}
          >
            Delete project
          </Button>
        </Case>
        <Case label="title only">
          <Button
            variant="outline"
            onClick={async () => {
              const agreed = await confirm({ title: "Leave without saving?" })
              setAnswer(agreed ? "Left." : "Stayed.")
            }}
          >
            Leave
          </Button>
        </Case>
        <Case label="cancelLabel">
          <Button
            variant="outline"
            onClick={async () => {
              const agreed = await confirm({
                title: "Discard this draft?",
                confirmLabel: "Discard",
                cancelLabel: "Keep editing",
                variant: "destructive",
              })
              setAnswer(agreed ? "Discarded." : "Kept.")
            }}
          >
            Discard
          </Button>
        </Case>
        <Case label="long description">
          <Button
            variant="outline"
            onClick={async () => {
              const agreed = await confirm({
                title: "Transfer ownership of Acme?",
                description: Array.from(
                  { length: 8 },
                  () =>
                    "The new owner can remove anyone, including you. Billing moves to their card on the next invoice, and API keys you created stop working within 24 hours."
                ).join(" "),
                confirmLabel: "Transfer",
              })
              setAnswer(agreed ? "Transferred." : "Canceled.")
            }}
          >
            Transfer
          </Button>
        </Case>
        <output className="min-h-lh min-w-24 text-sm text-muted-foreground">
          {answer}
        </output>
      </Demo>

      <Demo title="Toast" note="The shared toast() shows in the host.">
        <Case label='toast() · toast={{ side: "bottom", align: "center" }}'>
          <Button variant="outline" onClick={() => toast("Event created")}>
            Show toast
          </Button>
        </Case>
      </Demo>
    </>
  )
}
