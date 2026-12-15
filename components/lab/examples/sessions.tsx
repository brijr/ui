"use client"

import * as React from "react"
import {
  LaptopIcon,
  MonitorIcon,
  SmartphoneIcon,
  TabletIcon,
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AutoHeight } from "@/components/ui/auto-height"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const devices = {
  laptop: LaptopIcon,
  desktop: MonitorIcon,
  phone: SmartphoneIcon,
  tablet: TabletIcon,
}

export type Session = {
  id: string
  device: keyof typeof devices
  browser: string
  city: string
  ip: string
  /** The day it was last used, as YYYY-MM-DD. */
  lastActive: string
  current?: boolean
}

const signedIn: Session[] = [
  {
    id: "macbook",
    device: "laptop",
    browser: "Chrome on macOS",
    city: "Lisbon",
    ip: "203.0.113.24",
    lastActive: "2026-11-30",
    current: true,
  },
  {
    id: "iphone",
    device: "phone",
    browser: "Safari on iPhone",
    city: "Lisbon",
    ip: "198.51.100.7",
    lastActive: "2026-11-28",
  },
  {
    id: "windows",
    device: "desktop",
    browser: "Firefox on Windows",
    city: "Porto",
    ip: "192.0.2.146",
    lastActive: "2026-11-12",
  },
  {
    id: "ipad",
    device: "tablet",
    browser: "Safari on iPad",
    city: "São Paulo",
    ip: "203.0.113.90",
    lastActive: "2026-10-21",
  },
]

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

const plural = (count: number) =>
  count === 1
    ? "1 other session"
    : `${count.toLocaleString("en-US")} other sessions`

export default function Sessions({
  initialSessions = signedIn,
}: {
  initialSessions?: Session[]
}) {
  const [sessions, setSessions] = React.useState(initialSessions)
  const [notice, setNotice] = React.useState("")
  const others = sessions.filter((session) => !session.current)
  const buttons = React.useRef(new Map<string, HTMLButtonElement>())
  const signOutAll = React.useRef<HTMLButtonElement>(null)

  function signOut(session: Session) {
    // Focus the next session's button, or the one before, before this row goes.
    const at = others.indexOf(session)
    const next = others[at + 1] ?? others[at - 1]
    ;(next ? buttons.current.get(next.id) : signOutAll.current)?.focus()
    setSessions(sessions.filter((item) => item !== session))
    setNotice(`Signed out of ${session.browser} in ${session.city}.`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h3 />}>Sessions</CardTitle>
        <CardDescription>Sign out of any you don’t recognize.</CardDescription>
      </CardHeader>
      <CardContent>
        <p aria-live="polite" className="sr-only">
          {notice}
        </p>
        <AutoHeight>
          <ul className="flex flex-col divide-y">
            {sessions.map((session) => {
              const Icon = devices[session.device]
              return (
                <li
                  key={session.id}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="flex h-5.5 shrink-0 items-center self-start text-muted-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex min-h-5.5 flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="min-w-0 wrap-break-word">
                        {session.browser}
                      </span>
                      {session.current ? (
                        <Badge variant="secondary">This device</Badge>
                      ) : null}
                    </div>
                    <div className="text-muted-foreground">
                      <Tooltip toggleable>
                        <TooltipTrigger
                          render={
                            <button
                              type="button"
                              className="relative rounded-xs underline decoration-dotted underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-x-2 pointer-coarse:after:-inset-y-3.5"
                            />
                          }
                        >
                          {session.city}
                        </TooltipTrigger>
                        <TooltipContent>IP address {session.ip}</TooltipContent>
                      </Tooltip>
                      {" · "}
                      {session.current ? (
                        "Active now"
                      ) : (
                        <time dateTime={session.lastActive}>
                          {day.format(new Date(session.lastActive))}
                        </time>
                      )}
                    </div>
                  </div>
                  {session.current ? null : (
                    <Button
                      ref={(button) => {
                        if (!button) return
                        buttons.current.set(session.id, button)
                        return () => {
                          buttons.current.delete(session.id)
                        }
                      }}
                      size="xs"
                      variant="ghost"
                      aria-label={`Sign out of ${session.browser} in ${session.city}`}
                      onClick={() => signOut(session)}
                    >
                      Sign out
                    </Button>
                  )}
                </li>
              )
            })}
          </ul>
        </AutoHeight>
      </CardContent>
      <CardFooter>
        <AlertDialog>
          <AlertDialogTrigger
            ref={signOutAll}
            payload={others.length}
            disabled={others.length === 0}
            focusableWhenDisabled
            render={<Button variant="outline" size="sm" />}
          >
            Sign out of other sessions
          </AlertDialogTrigger>
          <AlertDialogContent>
            {({ payload }) => (
              <>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Sign out of {plural(Number(payload))}?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    They’ll need to sign in again. You stay signed in here.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    onClick={() => {
                      setSessions(sessions.filter((item) => item.current))
                      setNotice(`Signed out of ${plural(others.length)}.`)
                    }}
                  >
                    Sign out
                  </AlertDialogAction>
                </AlertDialogFooter>
              </>
            )}
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  )
}
