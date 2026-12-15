"use client"

import * as React from "react"
import {
  CircleCheckIcon,
  CircleDashedIcon,
  CircleIcon,
  ContrastIcon,
  SignalHighIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIcon,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

const statuses = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In progress" },
  { value: "done", label: "Done" },
]

const defaultIssue = {
  id: "BR-217",
  team: "Acme",
  project: "Web app",
  title: "Invoice PDF shows the wrong due date",
  status: "in-progress",
  priority: "High",
  labels: ["Bug", "Billing"],
  assignee: { name: "Ines Duarte", initials: "ID" },
  opened: "Opened Nov 3 by Hollis",
  description:
    "Invoices sent after 6 PM Pacific show the next day’s date. The PDF uses the server’s time zone instead of the customer’s.",
  url: "https://acme.example.com/issues/BR-217",
}

function StatusIcon({ status }: { status: string }) {
  if (status === "done") {
    return <CircleCheckIcon aria-hidden="true" className="text-success" />
  }
  if (status === "in-progress") {
    return <ContrastIcon aria-hidden="true" className="text-info" />
  }
  if (status === "todo") return <CircleIcon aria-hidden="true" />
  return <CircleDashedIcon aria-hidden="true" />
}

function Property({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-8 items-center gap-3">
      <dt className="w-20 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="flex min-w-0 flex-wrap items-center gap-1.5">
        {children}
      </dd>
    </div>
  )
}

export default function Issue({
  issue = defaultIssue,
}: {
  issue?: typeof defaultIssue
}) {
  const [status, setStatus] = React.useState(issue.status)

  return (
    <Card>
      <CardHeader>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#acme">{issue.team}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#web-app">{issue.project}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{issue.id}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <CardTitle render={<h3 />}>{issue.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <dl className="flex flex-col gap-1">
            <Property label="Status">
              <Select
                items={statuses}
                value={status}
                onValueChange={(next) => {
                  if (next) setStatus(next)
                }}
              >
                <SelectTrigger size="sm" aria-label="Status">
                  <StatusIcon status={status} />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      <SelectItemIcon>
                        <StatusIcon status={item.value} />
                      </SelectItemIcon>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Property>
            <Property label="Priority">
              <SignalHighIcon
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              {issue.priority}
            </Property>
            <Property label="Labels">
              {issue.labels.map((label) => (
                <Badge key={label} variant="outline">
                  {label}
                </Badge>
              ))}
            </Property>
            <Property label="Assignee">
              <Avatar className="size-6">
                <AvatarFallback aria-hidden="true">
                  {issue.assignee.initials}
                </AvatarFallback>
              </Avatar>
              <span className="truncate">{issue.assignee.name}</span>
            </Property>
          </dl>
          <Separator />
          <p className="text-pretty">{issue.description}</p>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <span className="min-w-0 truncate text-muted-foreground">
          {issue.opened}
        </span>
        <CopyButton value={issue.url} variant="outline" size="sm">
          Copy link
        </CopyButton>
      </CardFooter>
    </Card>
  )
}
