"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@ui-sdk/react/input"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea"
import { cn } from "cn"
import { resizeText } from "@/lib/layout-motion"
import { Button } from "@/components/ui/button"
import {
  inputGroupClassName,
  inputGroupControlClassName,
} from "@/components/ui/input"

/** One box around an input or textarea, its addons and its buttons. */
function InputGroup({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "input-group",
      className: cn(
        inputGroupClassName,
        "has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:bg-input/50 has-[:is(input,textarea):disabled]:opacity-50 has-[:is(input,textarea)[readonly]]:bg-muted/50 has-[>[data-align^=block]]:h-auto has-[>[data-align^=block]]:flex-col has-[>[data-align^=block]]:items-stretch has-[>textarea]:h-auto has-[:is(input,textarea):disabled]:*:data-[slot=input-group-addon]:cursor-not-allowed dark:has-[:is(input,textarea):disabled]:bg-input/80 has-[:is(input,textarea):disabled]:**:data-disabled:opacity-100! has-[>[data-align=inline-end]]:[&>:is(input,textarea)]:pe-2 has-[>[data-align=inline-start]]:[&>:is(input,textarea)]:ps-2",
        className
      ),
      ...props,
    },
    render
  )
}

function InputGroupInput({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof InputPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <InputPrimitive
      // A value lays out in the direction of its first letter, as in Input.
      className={cn(
        inputGroupControlClassName,
        "min-h-8.5 not-[[type=password]]:[unicode-bidi:plaintext]",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TextareaPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <TextareaPrimitive
      className={cn(
        inputGroupControlClassName,
        "h-auto min-h-16 resize-none py-2 [unicode-bidi:plaintext] not-[[rows]]:field-sizing-content not-[[rows]]:max-h-64",
        className
      )}
      {...mergeProps({ ref: resizeText }, props)}
    />
  )
}

/**
 * Text, an icon or buttons beside the control. Pressing it focuses the control,
 * except on something pressable. Text beside the control takes at most half
 * the box, and truncates past that.
 */
function InputGroupAddon({
  className,
  align = "inline-start",
  render,
  onMouseDown,
  ...props
}: Omit<PartProps<"div">, "className"> & {
  className?: string
  /** Which edge of the control it sits on. The block edges get their own row. */
  align?: "inline-start" | "inline-end" | "block-start" | "block-end"
}) {
  return renderElement(
    "div",
    {
      "data-slot": "input-group-addon",
      "data-align": align,
      className: cn(
        "flex shrink-0 cursor-text items-center gap-2 text-base text-muted-foreground select-none data-[align=block-end]:order-last data-[align=block-end]:ps-3 data-[align=block-end]:pe-1.5 data-[align=block-end]:pb-1.5 data-[align=block-end]:has-[>button:first-child]:ps-1.5 data-[align=block-start]:order-first data-[align=block-start]:px-3 data-[align=block-start]:pt-2 data-[align=inline-end]:order-last data-[align=inline-end]:pe-3 data-[align=inline-end]:has-[>button]:pe-0.75 data-[align=inline-start]:order-first data-[align=inline-start]:ps-3 data-[align=inline-start]:has-[>button]:ps-0.75 pointer-fine:text-sm [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4 [&[data-align^=inline]]:has-[>[data-slot=input-group-text]]:max-w-1/2 [&[data-align^=inline]]:has-[>[data-slot=input-group-text]]:min-w-0 [&[data-align^=inline]]:has-[>[data-slot=input-group-text]]:shrink",
        className
      ),
      onMouseDown: (event: React.MouseEvent<HTMLDivElement>) => {
        onMouseDown?.(event)
        const addon = event.currentTarget
        const target = event.target as Element
        // React also passes on presses in a popup portaled out of the addon.
        if (event.defaultPrevented || !addon.contains(target)) return
        const control = target.closest(
          "button, a, input, textarea, select, label, [role=button], [tabindex], [popover]"
        )
        if (control && addon.contains(control)) return
        event.preventDefault()
        addon
          .closest("[data-slot=input-group]")
          ?.querySelector<HTMLElement>(":is(input, textarea)")
          ?.focus()
      },
      ...props,
    },
    render
  )
}

function InputGroupText({
  className,
  render,
  ...props
}: Omit<PartProps<"span">, "className"> & { className?: string }) {
  return renderElement(
    "span",
    {
      "data-slot": "input-group-text",
      title: typeof props.children === "string" ? props.children : undefined,
      className: cn(
        // Its own direction too, so a cut-off URL keeps its start in a right-to-left form.
        "min-w-0 text-base text-muted-foreground [unicode-bidi:plaintext] in-[[data-align^=inline]]:truncate pointer-fine:text-sm",
        className
      ),
      ...props,
    },
    render
  )
}

/** A Button that fits inside the box. */
function InputGroupButton({
  className,
  variant = "ghost",
  size = "xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant={variant}
      size={size}
      className={cn("rounded-sm", className)}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupInput,
  InputGroupTextarea,
  InputGroupAddon,
  InputGroupText,
  InputGroupButton,
}
