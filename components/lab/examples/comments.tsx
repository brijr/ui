"use client"

import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

export type Comment = {
  id: number
  name: string
  initials: string
  avatar?: string
  time: string
  text: string
}

const start: Comment[] = [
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

export default function Comments({
  initialComments = start,
}: {
  initialComments?: Comment[]
}) {
  const [comments, setComments] = React.useState(initialComments)
  const [text, setText] = React.useState("")

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Comments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {comments.length === 0 ? (
            <p className="text-muted-foreground">No comments yet.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {comments.map((comment) => (
                <li key={comment.id} className="flex gap-3">
                  <Avatar className="size-8">
                    {comment.avatar ? (
                      <AvatarImage src={comment.avatar} alt="" />
                    ) : null}
                    <AvatarFallback aria-hidden="true">
                      {comment.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span dir="auto" className="font-medium wrap-anywhere">
                        {comment.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {comment.time}
                      </span>
                    </p>
                    <p
                      dir="auto"
                      className="text-pretty wrap-break-word whitespace-pre-line"
                    >
                      {comment.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <p aria-live="polite" className="sr-only">
            {comments.length === 1
              ? "1 comment"
              : `${comments.length.toLocaleString("en-US")} comments`}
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
