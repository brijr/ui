"use client"

import * as React from "react"
import {
  CheckIcon,
  ChevronDownIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleXIcon,
  GitMergeIcon,
  InfoIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
  createTimelineController,
  type TimelineStatus,
} from "@/components/ui/timeline"

import { Case, Demo, Pattern } from "../demo"

const activity = [
  {
    title: "Deployed to production",
    dateTime: "2026-11-10T14:32",
    time: "Today, 2:32 PM",
    description: "Version 2.4.1 is live in every region.",
  },
  {
    title: "Checks passed",
    dateTime: "2026-11-10T14:20",
    time: "Today, 2:20 PM",
    description: "312 tests and the bundle size budget.",
  },
  {
    title: "Pull request merged",
    dateTime: "2026-11-10T13:58",
    time: "Today, 1:58 PM",
    description: "Ada merged Cache search results into main.",
  },
  {
    title: "Review requested",
    dateTime: "2026-11-09T17:05",
    time: "Yesterday, 5:05 PM",
    description: "Grace and Linus were asked to review.",
  },
]

const order: {
  value: string
  title: string
  dateTime: string
  time: string
  description: string
  status: TimelineStatus
}[] = [
  {
    value: "placed",
    title: "Order placed",
    dateTime: "2026-11-01",
    time: "Nov 1",
    description: "We received your order.",
    status: "complete",
  },
  {
    value: "packed",
    title: "Packed",
    dateTime: "2026-11-02",
    time: "Nov 2",
    description: "Your items left the shelf.",
    status: "complete",
  },
  {
    value: "shipped",
    title: "Shipped, in transit",
    dateTime: "2026-11-03",
    time: "Nov 3",
    description: "On its way with the carrier.",
    status: "current",
  },
  {
    value: "delivered",
    title: "Delivered",
    dateTime: "2026-11-05",
    time: "Nov 5",
    description: "Expected by Thursday.",
    status: "upcoming",
  },
]

const statuses = [
  {
    variant: "success",
    icon: CircleCheckIcon,
    title: "Backup finished",
    time: "9:00 AM",
    dateTime: "2026-11-10T09:00",
  },
  {
    variant: "info",
    icon: InfoIcon,
    title: "Maintenance scheduled",
    time: "8:40 AM",
    dateTime: "2026-11-10T08:40",
  },
  {
    variant: "warning",
    icon: CircleAlertIcon,
    title: "Storage at 85%",
    time: "8:15 AM",
    dateTime: "2026-11-10T08:15",
  },
  {
    variant: "destructive",
    icon: CircleXIcon,
    title: "Build failed",
    time: "7:52 AM",
    dateTime: "2026-11-10T07:52",
  },
] as const

const milestones = [
  {
    title: "Kickoff",
    dateTime: "2026-01",
    time: "January",
    status: "complete",
  },
  {
    title: "Design review",
    dateTime: "2026-03",
    time: "March",
    status: "complete",
  },
  { title: "Beta", dateTime: "2026-06", time: "June", status: "current" },
  {
    title: "Launch",
    dateTime: "2026-09",
    time: "September",
    status: "upcoming",
  },
] as const

const releases = [
  {
    title: "Version 2.4",
    dateTime: "2026-10-28",
    time: "October 28",
    description: "Faster search and resumable uploads.",
    changes: [
      "Search now matches file contents, not only names.",
      "Uploads resume after the connection drops.",
    ],
  },
  {
    title: "Version 2.3",
    dateTime: "2026-09-30",
    time: "September 30",
    description: "Shared links and a new sidebar.",
    changes: [
      "Shared links remember the folder they were opened from.",
      "The sidebar collapses to icons on narrow screens.",
    ],
  },
]

const updates = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  author: ["Ada", "Grace", "Linus"][index % 3],
  date: `2026-11-${String(10 - index).padStart(2, "0")}`,
  time: `Nov ${10 - index}`,
  text: [
    "Shipped the new onboarding flow.",
    "Fixed the flaky upload test.",
    "Moved the docs to the new theme.",
  ][index % 3],
}))

function OrderStatus() {
  const [controller] = React.useState(() => createTimelineController())
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button
        variant="outline"
        size="sm"
        onClick={() => controller.focus("shipped")}
      >
        Go to current step
      </Button>
      <Timeline aria-label="Order status" controller={controller}>
        {order.map((step) => (
          <TimelineItem
            key={step.value}
            value={step.value}
            status={step.status}
          >
            <TimelineMarker>
              {step.status === "complete" ? (
                <CheckIcon aria-hidden="true" />
              ) : null}
            </TimelineMarker>
            <TimelineConnector />
            <TimelineTitle>{step.title}</TimelineTitle>
            <TimelineTime dateTime={step.dateTime}>{step.time}</TimelineTime>
            <TimelineDescription>{step.description}</TimelineDescription>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}

function Feed() {
  const [count, setCount] = React.useState(3)
  const [busy, setBusy] = React.useState(false)
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Timeline feed busy={busy} aria-label="Team updates">
        {updates.slice(0, count).map((update) => (
          <TimelineItem key={update.id}>
            <TimelineMarker />
            <TimelineConnector />
            <TimelineTitle>{update.author}</TimelineTitle>
            <TimelineTime dateTime={update.date}>{update.time}</TimelineTime>
            <TimelineDescription>{update.text}</TimelineDescription>
          </TimelineItem>
        ))}
      </Timeline>
      <Button
        variant="outline"
        size="sm"
        disabled={busy || count >= updates.length}
        onClick={() => {
          setBusy(true)
          setTimeout(() => {
            setCount((previous) => previous + 3)
            setBusy(false)
          }, 600)
        }}
      >
        {busy ? "Loading…" : "Load more"}
      </Button>
    </div>
  )
}

export default function TimelineDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-72">
          <Timeline aria-label="Pull request">
            <TimelineItem>
              <TimelineMarker>
                <GitMergeIcon aria-hidden="true" />
              </TimelineMarker>
              <TimelineConnector />
              <TimelineTitle>Merged into main</TimelineTitle>
              <TimelineTime dateTime="2026-11-10T13:58">1:58 PM</TimelineTime>
            </TimelineItem>
            <TimelineItem>
              <TimelineMarker />
              <TimelineTitle>Opened by Ada</TimelineTitle>
              <TimelineTime dateTime="2026-11-09T10:12">Yesterday</TimelineTime>
            </TimelineItem>
          </Timeline>
        </div>
      </Demo>
      <Demo
        title="Marker variant"
        note="Status tokens color the dot or the icon. Say the status in the text too: a marker only shows it to sighted people."
      >
        <Case label="variant · icon" className="w-72">
          <Timeline aria-label="System events">
            {statuses.map((event) => (
              <TimelineItem key={event.title}>
                <TimelineMarker variant={event.variant}>
                  <event.icon aria-hidden="true" />
                </TimelineMarker>
                <TimelineConnector />
                <TimelineTitle>{event.title}</TimelineTitle>
                <TimelineTime dateTime={event.dateTime}>
                  {event.time}
                </TimelineTime>
              </TimelineItem>
            ))}
          </Timeline>
        </Case>
        <Case label="variant · dot" className="w-72">
          <Timeline aria-label="System events, dots">
            {statuses.map((event) => (
              <TimelineItem key={event.title}>
                <TimelineMarker variant={event.variant} />
                <TimelineConnector />
                <TimelineTitle>{event.title}</TimelineTitle>
                <TimelineTime dateTime={event.dateTime}>
                  {event.time}
                </TimelineTime>
              </TimelineItem>
            ))}
          </Timeline>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Activity"
          note="A list with one tab stop. Tab in, then Up and Down move between events, and Home and End jump to the ends."
        >
          <Case label="dots" className="w-72">
            <Timeline aria-label="Activity">
              {activity.map((event) => (
                <TimelineItem key={event.title}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTitle>{event.title}</TimelineTitle>
                  <TimelineTime dateTime={event.dateTime}>
                    {event.time}
                  </TimelineTime>
                  <TimelineDescription>{event.description}</TimelineDescription>
                </TimelineItem>
              ))}
            </Timeline>
          </Case>
          <Case label="title and time only" className="w-72">
            <Timeline aria-label="Activity, compact">
              {activity.map((event) => (
                <TimelineItem key={event.title}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTitle>{event.title}</TimelineTitle>
                  <TimelineTime dateTime={event.dateTime}>
                    {event.time}
                  </TimelineTime>
                </TimelineItem>
              ))}
            </Timeline>
          </Case>

          <Case label="unbreakable title and description" className="w-56">
            <Timeline aria-label="Uploads">
              <TimelineItem>
                <TimelineMarker />
                <TimelineTitle>
                  Uploaded IMG_20250914_183022_HDR_portrait_edited.HEIC
                </TimelineTitle>
                <TimelineDescription>
                  https://files.example.com/uploads/9f8e7d6c5b4a/original
                </TimelineDescription>
              </TimelineItem>
            </Timeline>
          </Case>
        </Pattern>
        <Pattern
          title="Status"
          note='status="complete", "current" or "upcoming" shows a process. The current step takes the tab stop first and has aria-current="step".'
        >
          <Case label="status · controller" className="w-72">
            <OrderStatus />
          </Case>
          <Case label="status · no icons" className="w-72">
            <Timeline aria-label="Order status, dots">
              {order.map((step) => (
                <TimelineItem key={step.value} status={step.status}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTitle>{step.title}</TimelineTitle>
                  <TimelineTime dateTime={step.dateTime}>
                    {step.time}
                  </TimelineTime>
                </TimelineItem>
              ))}
            </Timeline>
          </Case>
        </Pattern>
        <Pattern
          title="Horizontal"
          layout="stack"
          note='orientation="horizontal" lays the events out in a row, and Left and Right move between them. loop={false} stops at the ends.'
        >
          <Case
            label='orientation="horizontal" · loop={false}'
            className="w-full max-w-xl"
          >
            <Timeline
              orientation="horizontal"
              loop={false}
              aria-label="Roadmap"
            >
              {milestones.map((milestone) => (
                <TimelineItem key={milestone.title} status={milestone.status}>
                  <TimelineMarker>
                    {milestone.status === "complete" ? (
                      <CheckIcon aria-hidden="true" />
                    ) : null}
                  </TimelineMarker>
                  <TimelineConnector />
                  <TimelineTitle>{milestone.title}</TimelineTitle>
                  <TimelineTime dateTime={milestone.dateTime}>
                    {milestone.time}
                  </TimelineTime>
                </TimelineItem>
              ))}
            </Timeline>
          </Case>
          <Case
            label='orientation="horizontal" · no status'
            className="w-full max-w-xl"
          >
            <Timeline orientation="horizontal" aria-label="Roadmap, plain">
              {milestones.map((milestone) => (
                <TimelineItem key={milestone.title}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTitle>{milestone.title}</TimelineTitle>
                  <TimelineTime dateTime={milestone.dateTime}>
                    {milestone.time}
                  </TimelineTime>
                </TimelineItem>
              ))}
            </Timeline>
          </Case>
        </Pattern>
        <Pattern
          title="Details and feed"
          note="A Collapsible inside an event stays in the tab order after it. With feed, the events are articles, and Page Down and Page Up move between them."
        >
          <Case label="Collapsible inside" className="w-72">
            <Timeline aria-label="Changelog">
              {releases.map((release) => (
                <TimelineItem key={release.title}>
                  <TimelineMarker />
                  <TimelineConnector />
                  <TimelineTitle>{release.title}</TimelineTitle>
                  <TimelineTime dateTime={release.dateTime}>
                    {release.time}
                  </TimelineTime>
                  <TimelineDescription>
                    {release.description}
                  </TimelineDescription>
                  <Collapsible>
                    <CollapsibleTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="xs"
                          className="group/details -ms-2.5 mt-1"
                        />
                      }
                    >
                      What changed
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="transition-transform duration-(--duration-layout) ease-(--easing-move) group-data-[open]/details:rotate-180"
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <ul className="list-disc ps-4 pt-1 text-muted-foreground">
                        {release.changes.map((change) => (
                          <li key={change}>{change}</li>
                        ))}
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>
                </TimelineItem>
              ))}
            </Timeline>
          </Case>
          <Case label="feed · busy" className="w-72">
            <Feed />
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
