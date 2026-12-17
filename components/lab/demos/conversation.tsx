"use client"

import * as React from "react"
import { ChevronsDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
  createConversationController,
} from "@/components/ui/conversation"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Message, MessageContent } from "@/components/ui/message"

import { Case, Demo } from "../demo"

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-80 w-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground">
      {children}
    </div>
  )
}

function Turns({
  count,
  answer = "The view follows the newest message until you scroll up.",
}: {
  count: number
  answer?: string
}) {
  return Array.from({ length: count }, (_, index) => (
    <Message key={index} from={index % 2 === 0 ? "user" : "assistant"}>
      <MessageContent>
        {index % 2 === 0
          ? `Question ${index / 2 + 1}`
          : `Answer ${(index + 1) / 2}. ${answer}`}
      </MessageContent>
    </Message>
  ))
}

export default function ConversationDemo() {
  const [count, setCount] = React.useState(6)
  const [controller] = React.useState(createConversationController)

  return (
    <>
      <Demo
        title="Example"
        anchor="follows-the-end"
        note="Add messages, then scroll up and add more. The button goes back to the newest."
        preview="wide"
      >
        <div className="flex w-full max-w-xl flex-col gap-3">
          <Frame>
            <Conversation controller={controller}>
              <ConversationContent>
                <Turns count={count} />
              </ConversationContent>
            </Conversation>
          </Frame>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCount((n) => n + 2)}
            >
              Add messages
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => controller.scrollToEnd()}
            >
              Scroll to end
            </Button>
          </div>
        </div>
      </Demo>
      <Demo title="States" layout="compare">
        <Case label="empty" className="w-full max-w-xl">
          <Frame>
            <Conversation aria-label="Empty conversation">
              <ConversationContent>
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>Ask about your invoices</EmptyTitle>
                    <EmptyDescription>
                      Answers come from your own workspace.
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </ConversationContent>
            </Conversation>
          </Frame>
        </Case>
        <Case label="short" className="w-full max-w-xl">
          <Frame>
            <Conversation aria-label="Short conversation">
              <ConversationContent>
                <Turns count={2} />
              </ConversationContent>
            </Conversation>
          </Frame>
        </Case>
        <Case
          label="stickToEnd false · own ConversationScrollButton"
          className="w-full max-w-xl"
        >
          <Frame>
            <Conversation
              aria-label="Conversation with its own button"
              stickToEnd={false}
              scrollButton={
                <ConversationScrollButton aria-label="Newest message">
                  <ChevronsDownIcon aria-hidden="true" />
                </ConversationScrollButton>
              }
            >
              <ConversationContent>
                <Turns
                  count={8}
                  answer="This view opens at the top and stays where you leave it."
                />
              </ConversationContent>
            </Conversation>
          </Frame>
        </Case>
        <Case
          label="stickToEnd false · scrollButton null · scrollbar null"
          className="w-full max-w-xl"
        >
          <Frame>
            <Conversation
              aria-label="Plain conversation"
              stickToEnd={false}
              scrollButton={null}
              scrollbar={null}
            >
              <ConversationContent>
                <Turns
                  count={8}
                  answer="This view opens at the top and stays where you leave it."
                />
              </ConversationContent>
            </Conversation>
          </Frame>
        </Case>
      </Demo>
    </>
  )
}
