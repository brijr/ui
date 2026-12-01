"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

const start = [
  {
    id: 1,
    name: "Ines Duarte",
    initials: "ID",
    time: "2 hours ago",
    text: "The totals on page 3 don’t match the spreadsheet.",
  },
  {
    id: 2,
    name: "Theo Park",
    initials: "TP",
    time: "1 hour ago",
    text: "Fixed. The refund was counted twice.",
  },
]

export default function Comments() {
  const [comments, setComments] = React.useState(start)
  const [text, setText] = React.useState("")

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Comments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {comments.map((comment) => (
              <li key={comment.id} className="flex gap-3">
                <Avatar className="size-8">
                  <AvatarFallback aria-hidden="true">
                    {comment.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-medium">{comment.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {comment.time}
                    </span>
                  </p>
                  <p className="text-pretty wrap-break-word">{comment.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="sr-only">
            {comments.length} comments
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (text.trim() === "") return
              setComments([
                ...comments,
                {
                  id: Date.now(),
                  name: "Hollis Grant",
                  initials: "HG",
                  time: "Just now",
                  text: text.trim(),
                },
              ])
              setText("")
            }}
          >
            <InputGroup>
              <InputGroupTextarea
                aria-label="Comment"
                placeholder="Write a comment"
                submitShortcut="mod+enter"
                value={text}
                onValueChange={(next) => setText(next)}
              />
              <InputGroupAddon align="block-end">
                <InputGroupButton
                  type="submit"
                  variant="default"
                  className="ml-auto"
                  disabled={text.trim() === ""}
                  focusableWhenDisabled
                >
                  Comment
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </div>
      </CardContent>
    </Card>
  )
}
