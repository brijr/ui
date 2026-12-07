"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

export type Task = { id: number; title: string; done: boolean }

const start: Task[] = [
  { id: 1, title: "Send the October invoice", done: true },
  { id: 2, title: "Reply to Ines about the contract", done: false },
  { id: 3, title: "Book the venue", done: false },
]

export default function Tasks({
  initialTasks = start,
}: {
  initialTasks?: Task[]
}) {
  const [tasks, setTasks] = React.useState(initialTasks)
  const [title, setTitle] = React.useState("")
  const left = tasks.filter((task) => !task.done).length

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Today</CardTitle>
        <CardDescription aria-live="polite">
          {tasks.length === 0
            ? "Nothing yet"
            : left === 0
              ? "All done"
              : `${left.toLocaleString("en-US")} left`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 pointer-coarse:gap-6">
            {tasks.map((task) => (
              <Field key={task.id} orientation="horizontal">
                <Checkbox
                  checked={task.done}
                  onCheckedChange={(done) =>
                    setTasks(
                      tasks.map((other) =>
                        other.id === task.id
                          ? { ...task, done: done === true }
                          : other
                      )
                    )
                  }
                />
                <FieldLabel>
                  <span
                    dir="auto"
                    data-done={task.done || undefined}
                    className="font-normal data-done:text-muted-foreground data-done:line-through"
                  >
                    {task.title}
                  </span>
                </FieldLabel>
              </Field>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (title.trim() === "") return
              setTasks([
                ...tasks,
                { id: Date.now(), title: title.trim(), done: false },
              ])
              setTitle("")
            }}
          >
            <InputGroup>
              <InputGroupInput
                aria-label="New task"
                placeholder="Add a task"
                autoComplete="off"
                value={title}
                onValueChange={(next) => setTitle(next)}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="submit"
                  size="icon-xs"
                  aria-label="Add task"
                >
                  <PlusIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </div>
      </CardContent>
    </Card>
  )
}
