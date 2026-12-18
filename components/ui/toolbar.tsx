"use client"

import * as React from "react"
import {
  Toolbar as ToolbarPrimitive,
  ToolbarButton as ToolbarButtonPrimitive,
  ToolbarGroup as ToolbarGroupPrimitive,
  ToolbarInput as ToolbarInputPrimitive,
  ToolbarLink as ToolbarLinkPrimitive,
  ToolbarSeparator as ToolbarSeparatorPrimitive,
  createToolbarController,
} from "@ui-sdk/react/toolbar"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { inputClassName } from "@/components/ui/input"
import { toggleVariants } from "@/components/ui/toggle"

const toolbarVariants = cva(
  // The face is the touch target, including a standalone Toggle in this bar.
  "group/toolbar flex w-fit max-w-full items-center gap-1 data-[orientation=horizontal]:flex-wrap data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch pointer-coarse:[&_[data-slot=toggle]]:min-h-11 pointer-coarse:[&_[data-slot=toggle]]:min-w-11 pointer-coarse:[&_[data-slot=toggle]]:after:hidden",
  {
    variants: {
      variant: {
        default: "",
        outline:
          "rounded-lg border border-input bg-card p-1 shadow-(--elevation-control) dark:bg-input/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type ToolbarSize = NonNullable<VariantProps<typeof toggleVariants>["size"]>

const ToolbarContext = React.createContext<{ size: ToolbarSize }>({
  size: "default",
})

const toolbarItemClassName =
  "pointer-coarse:min-h-11 pointer-coarse:min-w-11 pointer-coarse:after:hidden"

function Toolbar({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof ToolbarPrimitive>,
  "className" | "children"
> &
  VariantProps<typeof toolbarVariants> & {
    className?: string
    children?: React.ReactNode
    /** The size of the buttons, links and fields inside. Toggles take their own. */
    size?: ToolbarSize
  }) {
  const context = React.useMemo(() => ({ size }), [size])
  return (
    <ToolbarPrimitive
      data-variant={variant}
      data-size={size}
      className={cn(toolbarVariants({ variant }), className)}
      {...props}
    >
      <ToolbarContext.Provider value={context}>
        {children}
      </ToolbarContext.Provider>
    </ToolbarPrimitive>
  )
}

function ToolbarButton({
  className,
  size,
  ...props
}: Omit<React.ComponentProps<typeof ToolbarButtonPrimitive>, "className"> & {
  className?: string
  size?: ToolbarSize
}) {
  const context = React.useContext(ToolbarContext)
  const itemSize = size ?? context.size
  return (
    <ToolbarButtonPrimitive
      data-size={itemSize}
      className={cn(
        toggleVariants({ size: itemSize }),
        "aria-expanded:bg-muted aria-expanded:text-foreground",
        toolbarItemClassName,
        className
      )}
      {...props}
    />
  )
}

function ToolbarLink({
  className,
  size,
  ...props
}: Omit<React.ComponentProps<typeof ToolbarLinkPrimitive>, "className"> & {
  className?: string
  size?: ToolbarSize
}) {
  const context = React.useContext(ToolbarContext)
  const itemSize = size ?? context.size
  return (
    <ToolbarLinkPrimitive
      data-size={itemSize}
      className={cn(
        toggleVariants({ size: itemSize }),
        "decoration-brand underline-offset-4 not-data-disabled:hover:underline not-data-disabled:active:underline",
        toolbarItemClassName,
        className
      )}
      {...props}
    />
  )
}

function ToolbarInput({
  className,
  size,
  ...props
}: Omit<
  React.ComponentProps<typeof ToolbarInputPrimitive>,
  "className" | "children"
> & {
  className?: string
  size?: ToolbarSize
}) {
  const context = React.useContext(ToolbarContext)
  const itemSize = size ?? context.size
  return (
    <ToolbarInputPrimitive
      data-size={itemSize}
      className={cn(
        inputClassName,
        "w-40 group-data-[orientation=vertical]/toolbar:w-auto data-[size=lg]:h-10 data-[size=sm]:h-8 data-[size=sm]:px-2.5 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80",
        className
      )}
      {...props}
    />
  )
}

function ToolbarGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof ToolbarGroupPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <ToolbarGroupPrimitive
      className={cn(
        "flex max-w-full items-center gap-1 group-data-[orientation=horizontal]/toolbar:flex-wrap group-data-[orientation=vertical]/toolbar:flex-col group-data-[orientation=vertical]/toolbar:items-stretch",
        className
      )}
      {...props}
    />
  )
}

function ToolbarSeparator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof ToolbarSeparatorPrimitive>,
  "className" | "children"
> & {
  className?: string
}) {
  // The separator's orientation is the way its line runs: across the toolbar.
  return (
    <ToolbarSeparatorPrimitive
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:mx-1 data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=vertical]:mx-0.5 data-[orientation=vertical]:my-1 data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

export {
  Toolbar,
  ToolbarButton,
  ToolbarLink,
  ToolbarInput,
  ToolbarGroup,
  ToolbarSeparator,
  createToolbarController,
  toolbarVariants,
}
