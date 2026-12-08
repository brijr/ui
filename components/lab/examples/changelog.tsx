"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Link } from "@/components/ui/link"
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

export type Release = {
  version: string
  title: string
  /** For the `time` element, like `2026-12-02`. */
  date: string
  dateLabel: string
  changes: string[]
  /** The newest release gets a badge. */
  latest?: boolean
}

const releases: Release[] = [
  {
    version: "2.4",
    title: "Faster search",
    date: "2026-12-02",
    dateLabel: "Dec 2",
    latest: true,
    changes: [
      "Results show as you type",
      "Search remembers your last five queries",
    ],
  },
  {
    version: "2.3",
    title: "Shared folders",
    date: "2026-11-14",
    dateLabel: "Nov 14",
    changes: ["Invite people to a folder by email", "See who changed what"],
  },
  {
    version: "2.2",
    title: "Dark mode",
    date: "2026-10-28",
    dateLabel: "Oct 28",
    changes: ["Follows your system setting, or choose one"],
  },
]

export default function Changelog({
  initialReleases = releases,
}: {
  initialReleases?: Release[]
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Changelog</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <Timeline aria-label="Releases">
            {initialReleases.map((release) => (
              <TimelineItem key={release.version}>
                <TimelineMarker />
                <TimelineConnector />
                <TimelineTitle>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>
                      {release.version} · {release.title}
                    </span>
                    {release.latest ? (
                      <Badge variant="secondary">Latest</Badge>
                    ) : null}
                  </span>
                </TimelineTitle>
                <TimelineTime dateTime={release.date}>
                  {release.dateLabel}
                </TimelineTime>
                <TimelineDescription render={<div />}>
                  <ul className="list-disc ps-4">
                    {release.changes.map((change) => (
                      <li key={change}>{change}</li>
                    ))}
                  </ul>
                </TimelineDescription>
              </TimelineItem>
            ))}
          </Timeline>
          <p className="text-sm">
            <Link href="#older-releases" variant="muted" arrow>
              Older releases
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
