"use client"

import * as React from "react"
import { useFieldControl } from "@ui-sdk/react/field"
import { renderElement } from "@ui-sdk/react/primitive"
import {
  Toggle as TogglePrimitive,
  ToggleGroup as ToggleGroupPrimitive,
  createToggleGroupController,
} from "@ui-sdk/react/toggle"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & { spacing: number }
>({
  size: "default",
  variant: "default",
  spacing: 0,
})

function ToggleGroup<T extends string = string>({
  className,
  variant = "default",
  size = "default",
  spacing = 0,
  children,
  name: ownName,
  form,
  disabled: ownDisabled,
  render,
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
     * A form reset returns the group to `defaultValue`. Falls back to the
     * name of the Field around the group.
     */
    name?: string
    /** The id of a form to belong to, when the group isn't inside that form. */
    form?: string
    /**
     * The gap between items, in spacing units. At 0 the items join into one
     * bar; above it each is its own button, so the group can wrap.
     */
    spacing?: number
  }) {
  // The library's toggles join no Field and submit nothing. With a name, the
  // group is controlled from here so hidden inputs can mirror what is pressed.
  const field = useFieldControl()
  const name = ownName ?? field?.name
  const disabled = ownDisabled || field?.disabled
  const submits = name !== undefined
  const [ownController] = React.useState(() => createToggleGroupController<T>())
  const groupController = controller ?? ownController
  const [pressed, setPressed] = React.useState<T[]>(defaultValue ?? [])
  const current = value ?? pressed
  const anchor = React.useRef<HTMLInputElement>(null)

  // The latest of each, for a form reset.
  const latest = React.useRef({ value, defaultValue, groupController })
  React.useLayoutEffect(() => {
    latest.current = { value, defaultValue, groupController }
  })

  React.useEffect(() => {
    const owner = submits ? anchor.current?.form : null
    if (!owner) return
    const onReset = (event: Event) => {
      // Like the library's own controls: wait to see whether the reset was
      // canceled, and leave a controlled value with no default as it is.
      setTimeout(() => {
        const now = latest.current
        if (event.defaultPrevented) return
        if (now.value !== undefined && now.defaultValue === undefined) return
        now.groupController.setValue(now.defaultValue ?? [])
      })
    }
    owner.addEventListener("reset", onReset)
    return () => owner.removeEventListener("reset", onReset)
  }, [submits, form])

  return (
    <ToggleGroupPrimitive<T>
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      style={
        {
          "--toggle-group-gap": `calc(var(--spacing) * ${spacing})`,
        } as React.CSSProperties
      }
      className={cn(
        // Spaced items that wrap get a wider gap between rows on touch, so
        // their hit areas never meet.
        "group/toggle-group isolate flex w-fit max-w-full items-center gap-(--toggle-group-gap) rounded-lg aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[spacing=0]:items-stretch data-[spacing=0]:data-[variant=outline]:shadow-(--elevation-control) dark:aria-invalid:ring-destructive/40 pointer-coarse:not-data-[spacing=0]:data-[orientation=horizontal]:gap-y-3.5",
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
      disabled={disabled}
      render={
        field
          ? (part, state) =>
              renderElement("div", field.props(part), render, state)
          : render
      }
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing }}>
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
              disabled={disabled}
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
      data-spacing={context.spacing}
      className={cn(
        toggleVariants({ variant: itemVariant, size: itemSize }),
        // Joined at spacing 0, where items shrink and wrap their labels to fit.
        // `last-of-type`, not `last`: a named group ends
        // with hidden inputs.
        "flex-auto shrink-0 not-data-[spacing=0]:flex-none focus:z-1 focus-visible:z-1 group-aria-invalid/toggle-group:focus-visible:ring-destructive/60 data-[spacing=0]:min-w-min data-[spacing=0]:shrink data-[spacing=0]:rounded-none data-[spacing=0]:wrap-anywhere data-[spacing=0]:shadow-none data-[spacing=0]:group-data-[orientation=horizontal]/toggle-group:first:rounded-s-lg data-[spacing=0]:group-data-[orientation=vertical]/toggle-group:first:rounded-t-lg data-[spacing=0]:group-data-[orientation=horizontal]/toggle-group:last-of-type:rounded-e-lg data-[spacing=0]:group-data-[orientation=vertical]/toggle-group:last-of-type:rounded-b-lg data-[spacing=0]:group-data-[orientation=horizontal]/toggle-group:data-[variant=outline]:border-s-0 data-[spacing=0]:group-data-[orientation=vertical]/toggle-group:data-[variant=outline]:border-t-0 data-[spacing=0]:group-data-[orientation=horizontal]/toggle-group:data-[variant=outline]:first:border-s data-[spacing=0]:group-data-[orientation=vertical]/toggle-group:data-[variant=outline]:first:border-t dark:group-aria-invalid/toggle-group:focus-visible:ring-destructive/70 group-data-[orientation=horizontal]/toggle-group:pointer-coarse:after:inset-x-0 group-data-[orientation=vertical]/toggle-group:pointer-coarse:after:inset-y-0",
        className
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
