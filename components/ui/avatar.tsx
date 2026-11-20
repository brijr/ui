import * as React from "react"
import {
  Avatar as AvatarPrimitive,
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarImage as AvatarImagePrimitive,
} from "@ui-sdk/react/avatar"
import { cn } from "cn"

function Avatar({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AvatarPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AvatarPrimitive
      className={cn(
        "@container relative flex size-9 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AvatarImagePrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AvatarImagePrimitive
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: Omit<React.ComponentProps<typeof AvatarFallbackPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <AvatarFallbackPrimitive
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-[40cqi] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }
