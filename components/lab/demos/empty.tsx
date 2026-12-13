"use client"

import * as React from "react"
import { FileTextIcon, InboxIcon, SearchXIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

import { Case, Demo, Pattern } from "../demo"

const variants = ["default", "outline", "muted"] as const

export default function EmptyDemo() {
  const [created, setCreated] = React.useState(false)
  return (
    <>
      <Demo title="Example" anchor="in-a-card" preview="plain">
        <div className="w-full max-w-lg">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>API keys</CardTitle>
              <CardDescription>Keys for your servers.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid min-h-36 content-center">
                {created ? (
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid gap-1">
                      <span className="text-sm">Development</span>
                      <span className="text-xs text-muted-foreground">
                        Sample key · Local only
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCreated(false)}
                    >
                      Revoke
                    </Button>
                  </div>
                ) : (
                  <Empty>
                    <EmptyHeader>
                      <EmptyTitle>No keys</EmptyTitle>
                      <EmptyDescription>
                        Create one to call the API from your server.
                      </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setCreated(true)}
                      >
                        Create sample key
                      </Button>
                    </EmptyContent>
                  </Empty>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </Demo>
      <Demo
        title="Variants"
        layout="compare"
        note="Left-aligned, so it starts on the same edge as the content it stands in for."
      >
        {variants.map((variant) => (
          <Case key={variant} label={variant} className="w-full max-w-lg">
            <Empty variant={variant}>
              <EmptyHeader>
                <EmptyTitle>No invoices yet</EmptyTitle>
                <EmptyDescription>
                  Invoices appear here after your first billing cycle.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm">Create invoice</Button>
              </EmptyContent>
            </Empty>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Parts" layout="stack">
          <Case label="EmptyMedia" className="w-full max-w-lg">
            <Empty variant="outline">
              <EmptyHeader>
                <EmptyMedia>
                  <InboxIcon />
                </EmptyMedia>
                <EmptyTitle>Inbox zero</EmptyTitle>
                <EmptyDescription>
                  New messages land here. You have none to read.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          </Case>
          <Case label="title only" className="w-full max-w-lg">
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No members</EmptyTitle>
              </EmptyHeader>
            </Empty>
          </Case>
          <Case
            label="two actions · link in the description"
            className="w-full max-w-lg"
          >
            <Empty variant="outline">
              <EmptyHeader>
                <EmptyMedia>
                  <FileTextIcon />
                </EmptyMedia>
                <EmptyTitle>Start your first document</EmptyTitle>
                <EmptyDescription>
                  Write from scratch or use a template.{" "}
                  <a href="#empty">Read the guide</a>.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm">New document</Button>
                <Button size="sm" variant="outline">
                  Browse templates
                </Button>
              </EmptyContent>
            </Empty>
          </Case>
          <Case label="render · section, h3, p" className="w-full max-w-lg">
            <Empty render={<section aria-label="Search results" />}>
              <EmptyHeader>
                <EmptyMedia>
                  <SearchXIcon />
                </EmptyMedia>
                <EmptyTitle render={<h3 />}>
                  No results for “quartely”
                </EmptyTitle>
                <EmptyDescription render={<p />}>
                  Check the spelling, or clear the filters.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm" variant="outline">
                  Clear filters
                </Button>
              </EmptyContent>
            </Empty>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
