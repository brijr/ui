"use client"

import * as React from "react"
import { CircleCheckIcon, CircleIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress, ProgressLabel } from "@/components/ui/progress"

const steps = [
  {
    value: "profile",
    title: "Add your company",
    text: "Your name and address go on every invoice.",
    action: "Add company",
  },
  {
    value: "bank",
    title: "Connect a bank account",
    text: "Payments arrive within 2 business days.",
    action: "Connect bank",
  },
  {
    value: "invoice",
    title: "Send an invoice",
    text: "Send one to yourself first to see what customers get.",
    action: "Create invoice",
  },
]

export default function SetupChecklist() {
  const [done, setDone] = React.useState(["profile"])
  const [open, setOpen] = React.useState(["bank"])

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Get set up</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <Progress
            value={done.length}
            max={steps.length}
            aria-valuetext={`${done.length} of ${steps.length} done`}
          >
            <ProgressLabel>
              {done.length} of {steps.length} done
            </ProgressLabel>
          </Progress>
          <Accordion value={open} onValueChange={(next) => setOpen(next)}>
            {steps.map((step, index) => {
              const finished = done.includes(step.value)
              return (
                <AccordionItem key={step.value} value={step.value}>
                  <AccordionTrigger header={<h4 />}>
                    <span className="flex items-center gap-2">
                      {finished ? (
                        <CircleCheckIcon
                          role="img"
                          aria-label="Done:"
                          className="size-4 text-success"
                        />
                      ) : (
                        <CircleIcon
                          aria-hidden="true"
                          className="size-4 text-muted-foreground"
                        />
                      )}
                      {step.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col items-start gap-3">
                      <p className="text-muted-foreground">{step.text}</p>
                      <Button
                        size="sm"
                        variant={finished ? "outline" : "default"}
                        onClick={() => {
                          if (finished) return
                          setDone([...done, step.value])
                          const next = steps[index + 1]
                          setOpen(next ? [next.value] : [])
                        }}
                      >
                        {finished ? "Edit" : step.action}
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </CardContent>
    </Card>
  )
}
