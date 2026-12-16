"use client"

import * as React from "react"
import { UserIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const people = [
  { name: "Ada Lovelace", initials: "AL", src: art.avatars.bird },
  { name: "Grace Hopper", initials: "GH", src: art.avatars.tower },
  { name: "Linus Torvalds", initials: "LT", src: art.avatars.walkers },
]

const [ada, grace] = people

/** A fresh URL each time, so the image always arrives after the fallback. */
function LateImage() {
  const [load, setLoad] = React.useState(0)

  return (
    <div className="flex items-center gap-3">
      <Avatar key={load}>
        {load > 0 ? (
          <AvatarImage src={`${ada.src}?load=${load}`} alt={ada.name} />
        ) : null}
        <AvatarFallback>{ada.initials}</AvatarFallback>
      </Avatar>
      <Button size="sm" variant="outline" onClick={() => setLoad((n) => n + 1)}>
        Load image
      </Button>
    </div>
  )
}

export default function AvatarDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage loading="lazy" src={ada.src} alt="" />
            <AvatarFallback aria-hidden>{ada.initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm">{ada.name}</span>
            <span className="text-sm text-muted-foreground">
              ada@example.com
            </span>
          </div>
        </div>
      </Demo>
      <Demo
        title="States"
        note="The broken URL is deliberate: the browser logs a failed request for it and the fallback stays."
      >
        <Case label="image · loaded">
          <Avatar>
            <AvatarImage src={ada.src} alt={ada.name} />
            <AvatarFallback>{ada.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="image · arrives late · fades in">
          <LateImage />
        </Case>
        <Case label="image · error">
          <Avatar>
            <AvatarImage src="/lab/missing-avatar.png" alt={grace.name} />
            <AvatarFallback>{grace.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="fallback only">
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="fallback · icon">
          <Avatar>
            <AvatarFallback>
              <UserIcon className="size-4" aria-hidden />
              <span className="sr-only">Unknown user</span>
            </AvatarFallback>
          </Avatar>
        </Case>
        <Case label="fallback · no children · icon">
          <Avatar>
            <AvatarFallback />
          </Avatar>
        </Case>
        <Case label="fallback · one letter">
          <Avatar>
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="fallback · three letters">
          <Avatar>
            <AvatarFallback>ABC</AvatarFallback>
          </Avatar>
        </Case>
      </Demo>
      <Demo
        title="Sizes"
        note="Avatar has no size prop; size-9 is the default and other sizes come from layout classes."
      >
        <Case label="size-6" className="self-end">
          <Avatar className="size-6">
            <AvatarImage loading="lazy" src={ada.src} alt={ada.name} />
            <AvatarFallback>{ada.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-9" className="self-end">
          <Avatar className="size-9">
            <AvatarImage loading="lazy" src={ada.src} alt={ada.name} />
            <AvatarFallback>{ada.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-10" className="self-end">
          <Avatar className="size-10">
            <AvatarImage loading="lazy" src={ada.src} alt={ada.name} />
            <AvatarFallback>{ada.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-12" className="self-end">
          <Avatar className="size-12">
            <AvatarImage loading="lazy" src={ada.src} alt={ada.name} />
            <AvatarFallback>{ada.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-16" className="self-end">
          <Avatar className="size-16">
            <AvatarImage loading="lazy" src={ada.src} alt={ada.name} />
            <AvatarFallback>{ada.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-6 · fallback" className="self-end">
          <Avatar className="size-6">
            <AvatarFallback>{grace.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-10 · fallback" className="self-end">
          <Avatar className="size-10">
            <AvatarFallback>{grace.initials}</AvatarFallback>
          </Avatar>
        </Case>
        <Case label="size-16 · fallback" className="self-end">
          <Avatar className="size-16">
            <AvatarFallback>{grace.initials}</AvatarFallback>
          </Avatar>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Group"
          note="No group part is exported; this is a plain flex row with negative space."
        >
          <Case label="-space-x-2 · ring wrapper">
            <div className="flex -space-x-2">
              {people.map((person) => (
                <div
                  key={person.name}
                  className="rounded-full ring-2 ring-background"
                >
                  <Avatar>
                    <AvatarImage
                      loading="lazy"
                      src={person.src}
                      alt={person.name}
                    />
                    <AvatarFallback>{person.initials}</AvatarFallback>
                  </Avatar>
                </div>
              ))}
              <div className="rounded-full ring-2 ring-background">
                <Avatar>
                  <AvatarFallback>+4</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </Case>
        </Pattern>
        <Pattern title="With name" layout="stack">
          <Case label="avatar + name + badge">
            <div className="flex items-center gap-2">
              <Avatar className="size-6">
                <AvatarImage loading="lazy" src={grace.src} alt="" />
                <AvatarFallback aria-hidden>{grace.initials}</AvatarFallback>
              </Avatar>
              <span className="text-sm">{grace.name}</span>
              <Badge variant="secondary">Admin</Badge>
            </div>
          </Case>
          <Case label="long name · truncate" className="w-56">
            <div className="flex w-full min-w-0 items-center gap-3">
              <Avatar>
                <AvatarFallback aria-hidden>MW</AvatarFallback>
              </Avatar>
              <span className="truncate text-sm">
                Maximilian Wolfeschlegelsteinhausenbergerdorff
              </span>
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
