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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type Step = { value: string; title: string; text: string; action: string }

const onboarding: Step[] = [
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

export default function SetupChecklist({
  steps = onboarding,
  defaultDone = ["profile"],
}: {
  steps?: Step[]
  defaultDone?: string[]
}) {
  const [done, setDone] = React.useState(defaultDone)
  const [open, setOpen] = React.useState(() =>
    steps
      .filter(({ value }) => !defaultDone.includes(value))
      .slice(0, 1)
      .map(({ value }) => value)
  )
  const triggers = React.useRef(new Map<string, HTMLElement>())
  const count = `${done.length} of ${steps.length} done`

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Get set up</CardTitle>
        <CardDescription aria-live="polite">
          {done.length === steps.length ? "You’re set up." : count}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <Progress
            aria-label="Setup"
            value={done.length}
            max={steps.length}
            getValueLabel={() => count}
          />
          <Accordion value={open} onValueChange={(next) => setOpen(next)}>
            {steps.map((step) => {
              const finished = done.includes(step.value)
              return (
                <AccordionItem key={step.value} value={step.value}>
                  <AccordionTrigger
                    header={<h4 />}
                    ref={(element) => {
                      if (element) triggers.current.set(step.value, element)
                    }}
                  >
                    <span className="flex items-start gap-2">
                      {finished ? (
                        <CircleCheckIcon
                          role="img"
                          aria-label="Done:"
                          className="mt-0.5 size-4 shrink-0 text-success"
                        />
                      ) : (
                        <CircleIcon
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        />
                      )}
                      {step.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col items-start gap-3">
                      {step.text ? (
                        <p className="text-muted-foreground">{step.text}</p>
                      ) : null}
                      {finished ? null : (
                        <Button
                          size="sm"
                          onClick={() => {
                            const next = steps.find(
                              ({ value }) =>
                                value !== step.value && !done.includes(value)
                            )
                            triggers.current.get((next ?? step).value)?.focus()
                            setDone([...done, step.value])
                            setOpen(next ? [next.value] : [])
                          }}
                        >
                          {step.action}
                        </Button>
                      )}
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
