"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Rating } from "@/components/ui/rating"
import { Textarea } from "@/components/ui/textarea"

export default function Review({
  order = "Desk lamp and 3 notebooks, delivered November 18.",
}: {
  /** What was ordered, and when it arrived. */
  order?: string
}) {
  const [score, setScore] = React.useState<number | null>(null)
  // What was sent, shown back as a receipt.
  const [sent, setSent] = React.useState<{ comment: string } | null>(null)
  const thanks = React.useRef<HTMLParagraphElement>(null)
  const title = React.useId()

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 id={title} />}>How was your order?</CardTitle>
        <CardDescription>{order}</CardDescription>
      </CardHeader>
      <CardContent>
        {/* The receipt takes the form’s cell, so the card keeps its height. */}
        <div className="grid *:col-start-1 *:row-start-1">
          <form
            inert={sent !== null}
            className={
              sent
                ? "invisible flex flex-col items-start gap-4"
                : "flex flex-col items-start gap-4"
            }
            onSubmit={(event) => {
              event.preventDefault()
              // The shortcut submits past the disabled button.
              if (score === null) return
              const comment = new FormData(event.currentTarget).get("comment")
              thanks.current?.focus()
              setSent({ comment: String(comment ?? "").trim() })
            }}
          >
            <Rating
              name="rating"
              aria-labelledby={title}
              value={score}
              onValueChange={(next) => setScore(next)}
            />
            <Field name="comment" className="w-full">
              <FieldLabel>
                Comment
                <span className="text-muted-foreground">Optional</span>
              </FieldLabel>
              <Textarea submitShortcut="mod+enter" />
            </Field>
            <Button
              type="submit"
              disabled={score === null}
              focusableWhenDisabled
            >
              Send review
            </Button>
          </form>
          <div className="flex flex-col items-start gap-3 self-start">
            <p
              ref={thanks}
              role="status"
              tabIndex={-1}
              className="outline-none"
            >
              {sent ? "Thanks for your review." : null}
            </p>
            {sent ? (
              <>
                <Rating
                  readOnly
                  value={score}
                  getValueLabel={(value, max) =>
                    `Your rating: ${value} out of ${max}`
                  }
                />
                {sent.comment ? (
                  <p className="line-clamp-3 wrap-break-word text-muted-foreground">
                    “{sent.comment}”
                  </p>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
