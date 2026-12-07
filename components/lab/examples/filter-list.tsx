"use client"

import * as React from "react"
import { ListFilterIcon, SearchIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

const defaultProjects = [
  { name: "Billing portal", status: "Active" },
  { name: "Brand refresh", status: "Paused" },
  { name: "Mobile app", status: "Active" },
  { name: "Old website", status: "Archived" },
]

const statuses = ["Active", "Paused", "Archived"]
const variants = {
  Active: "success",
  Paused: "warning",
  Archived: "outline",
} as const

export default function FilterList({
  projects = defaultProjects,
}: {
  projects?: { name: string; status: string }[]
}) {
  const [query, setQuery] = React.useState("")
  const [shown, setShown] = React.useState<string[]>([])
  const search = React.useRef<HTMLInputElement>(null)
  const found = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (shown.length === 0 || shown.includes(project.status))
  )

  function clear() {
    search.current?.focus()
    setQuery("")
    setShown([])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Projects</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            <InputGroup className="min-w-0 flex-1">
              <InputGroupAddon>
                <SearchIcon aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                ref={search}
                type="search"
                autoComplete="off"
                spellCheck={false}
                aria-label="Search projects"
                placeholder="Search"
                value={query}
                onValueChange={(next) => setQuery(next)}
              />
            </InputGroup>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                <ListFilterIcon />
                Status
                {shown.length > 0 ? (
                  <Badge variant="secondary">{shown.length}</Badge>
                ) : null}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {statuses.map((status) => (
                  <DropdownMenuCheckboxItem
                    key={status}
                    value={status}
                    checked={shown.includes(status)}
                    onCheckedChange={(checked) =>
                      setShown((list) =>
                        checked
                          ? [...list, status]
                          : list.filter((item) => item !== status)
                      )
                    }
                  >
                    {status}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p aria-live="polite" className="sr-only">
            {found.length} {found.length === 1 ? "project" : "projects"}
          </p>
          {found.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No projects found</EmptyTitle>
                <EmptyDescription>Try another name or status.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm" variant="outline" onClick={clear}>
                  Clear filters
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <ul className="flex flex-col divide-y">
              {found.map((project) => (
                <li
                  key={project.name}
                  className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="truncate font-medium">{project.name}</span>
                  <Badge
                    variant={variants[project.status as keyof typeof variants]}
                  >
                    {project.status}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
