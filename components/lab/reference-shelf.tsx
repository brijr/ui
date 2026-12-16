"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

/** Keep the reference examples addressable by their original fragments. */
export function ReferenceShelf({
  title,
  id,
  action,
  preview,
  children,
}: {
  title: string
  id: string
  action?: string
  preview?: React.ReactNode
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLElement>(null)
  const destination = React.useRef<HTMLElement | null>(null)
  React.useLayoutEffect(() => {
    const follow = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (!target || !root.current?.contains(target)) return
      destination.current = target
      setOpen(true)
    }
    follow()
    window.addEventListener("hashchange", follow)
    return () => window.removeEventListener("hashchange", follow)
  }, [])
  const chevron = (
    <ChevronDownIcon
      aria-hidden
      className="size-4 text-muted-foreground group-aria-expanded/shelf:rotate-180 motion-safe:transition-transform motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-move)"
    />
  )
  return (
    <section id={id} ref={root} className="scroll-mt-24">
      <Collapsible
        open={open}
        onOpenChange={setOpen}
        onOpenChangeComplete={(shown) => {
          if (
            shown &&
            destination.current &&
            location.hash === "#" + destination.current.id
          )
            destination.current.scrollIntoView()
          destination.current = null
        }}
      >
        {action ? (
          <div className="flex items-center justify-between gap-2 pb-2">
            <h2 className="text-sm leading-relaxed">{title}</h2>
            <CollapsibleTrigger
              render={
                <Button
                  size="sm"
                  variant="ghost"
                  className="group/shelf -me-2.5"
                  data-lab-press="header"
                />
              }
            >
              {action}
              {chevron}
            </CollapsibleTrigger>
          </div>
        ) : (
          <h2>
            {/* A full-width row presses with its fill alone, as Accordion
                does. Button's 97% press suits a button, but across this row
                it pulls each edge in by up to 13px. */}
            <CollapsibleTrigger
              render={
                <Button
                  variant="ghost"
                  data-lab-press="header"
                  className="group/shelf min-h-11 w-full justify-between active:scale-none! pointer-coarse:after:inset-y-0"
                />
              }
            >
              {title}
              {chevron}
            </CollapsibleTrigger>
          </h2>
        )}
        {preview}
        <CollapsibleContent keepMounted className={action ? "-mx-3" : ""}>
          <div className={action ? "px-2" : "px-3 pb-8"}>{children}</div>
        </CollapsibleContent>
      </Collapsible>
    </section>
  )
}
