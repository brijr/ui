"use client"

import * as React from "react"
import {
  Avatar as AvatarPrimitive,
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
} from "@ui-sdk/react/avatar"
import { UserIcon } from "lucide-react"
import { cn } from "cn"

/**
 * An image that arrives after the fallback has shown fades in over the
 * fallback's color. One that is ready when the avatar mounts, like a cached
 * image on page load, shows at once.
 */
function Avatar({
  className,
  onLoadingStatusChange,
  ...props
}: Omit<React.ComponentProps<typeof AvatarPrimitive>, "className"> & {
  className?: string
}) {
  const [fade, setFade] = React.useState(false)

  return (
    <AvatarPrimitive
      data-fade={fade || undefined}
      onLoadingStatusChange={(status, details) => {
        // Only an image that isn't ready yet passes through "loading"; a
        // cached one goes straight to "loaded".
        if (status === "loading") setFade(true)
        onLoadingStatusChange?.(status, details)
      }}
      className={cn(
        "group/avatar @container relative flex size-9 shrink-0 overflow-hidden rounded-full data-fade:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof AvatarImagePrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <AvatarImagePrimitive
      className={cn(
        "aspect-square size-full rounded-[inherit] object-cover outline-1 -outline-offset-1 outline-black/10 group-data-fade/avatar:transition-opacity group-data-fade/avatar:duration-(--duration-overlay) group-data-fade/avatar:ease-(--easing-enter) dark:outline-white/10",
        className
      )}
      {...props}
    />
  )
}

/** Initials, or a person icon when it has no children, like for a user with no name. */
function AvatarFallback({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof AvatarFallbackPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AvatarFallbackPrimitive
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-[40cqi] whitespace-nowrap text-muted-foreground [&>svg]:size-1/2 [&>svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children ?? <UserIcon aria-hidden="true" />}
    </AvatarFallbackPrimitive>
  )
}

export { Avatar, AvatarImage, AvatarFallback }
