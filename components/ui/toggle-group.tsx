"use client"

import * as React from "react"
import {
  Toggle as TogglePrimitive,
  ToggleGroup as ToggleGroupPrimitive,
  createToggleGroupController,
} from "@ui-sdk/react/toggle"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants>
>({
  size: "default",
  variant: "default",
})

function ToggleGroup<T extends string = string>({
  className,
  variant = "default",
  size = "default",
  children,
  name,
  form,
  value,
  defaultValue,
  onValueChange,
  controller,
  ...props
}: Omit<
  React.ComponentProps<typeof ToggleGroupPrimitive<T>>,
  "className" | "children"
> &
  VariantProps<typeof toggleVariants> & {
    className?: string
    children?: React.ReactNode
    /**
     * Submits the pressed values under this name, one form entry per value.
     * A form reset returns the group to `defaultValue`.
     */
    name?: string
    /** The id of a form to belong to, when the group isn't inside that form. */
    form?: string
  }) {
  // The library's toggles submit nothing. With a name, the group is controlled
  // from here so hidden inputs can mirror what is pressed.
  const submits = name !== undefined
  const [ownController] = React.useState(() => createToggleGroupController<T>())
  const groupController = controller ?? ownController
  const [pressed, setPressed] = React.useState<T[]>(defaultValue ?? [])
  const current = value ?? pressed
  const anchor = React.useRef<HTMLInputElement>(null)

  const onReset = React.useEffectEvent((event: Event) => {
    // Like the library's own controls: wait to see whether the reset was
    // canceled, and leave a controlled value with no default as it is.
    setTimeout(() => {
      if (event.defaultPrevented) return
      if (value !== undefined && defaultValue === undefined) return
      groupController.setValue(defaultValue ?? [])
    })
  })

  React.useEffect(() => {
    const owner = submits ? anchor.current?.form : null
    if (!owner) return
    owner.addEventListener("reset", onReset)
    return () => owner.removeEventListener("reset", onReset)
  }, [submits, form])

  return (
    <ToggleGroupPrimitive<T>
      data-variant={variant}
      data-size={size}
      className={cn(
        "group/toggle-group flex w-fit items-center rounded-lg data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[variant=outline]:shadow-(--elevation-control)",
        className
      )}
      value={submits ? current : value}
      defaultValue={submits ? undefined : defaultValue}
      onValueChange={
        submits
          ? (next, details) => {
              onValueChange?.(next, details)
              if (!details.canceled) setPressed(next)
            }
          : onValueChange
      }
      controller={submits ? groupController : controller}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
      {submits ? (
        <>
          {/* Unnamed, so it submits nothing: it only finds the owning form. */}
          <input ref={anchor} type="hidden" form={form} />
          {current.map((pressedValue) => (
            <input
              key={pressedValue}
              type="hidden"
              name={name}
              value={pressedValue}
              form={form}
              disabled={props.disabled}
            />
          ))}
        </>
      ) : null}
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  variant,
  size,
  ...props
}: Omit<React.ComponentProps<typeof TogglePrimitive>, "className" | "name"> &
  VariantProps<typeof toggleVariants> & { className?: string }) {
  const context = React.useContext(ToggleGroupContext)
  const itemVariant = variant ?? context.variant
  const itemSize = size ?? context.size

  return (
    <TogglePrimitive
      data-variant={itemVariant}
      data-size={itemSize}
      className={cn(
        toggleVariants({ variant: itemVariant, size: itemSize }),
        // `last-of-type`, not `last`: a named group ends with hidden inputs.
        "flex-auto shrink-0 rounded-none shadow-none group-data-[orientation=horizontal]/toggle-group:first:rounded-l-lg group-data-[orientation=vertical]/toggle-group:first:rounded-t-lg group-data-[orientation=horizontal]/toggle-group:last-of-type:rounded-r-lg group-data-[orientation=vertical]/toggle-group:last-of-type:rounded-b-lg focus:z-10 focus-visible:z-10 group-data-[orientation=horizontal]/toggle-group:data-[variant=outline]:border-l-0 group-data-[orientation=vertical]/toggle-group:data-[variant=outline]:border-t-0 group-data-[orientation=horizontal]/toggle-group:data-[variant=outline]:first:border-l group-data-[orientation=vertical]/toggle-group:data-[variant=outline]:first:border-t group-data-[orientation=horizontal]/toggle-group:pointer-coarse:after:inset-x-0 group-data-[orientation=vertical]/toggle-group:pointer-coarse:after:inset-y-0",
        className
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
