"use client"

import * as React from "react"
import {
  PasswordInput as PasswordInputPrimitive,
  PasswordInputControl as PasswordInputControlPrimitive,
  PasswordInputToggle as PasswordInputTogglePrimitive,
  createPasswordInputController,
} from "@ui-sdk/react/password-input"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { cn } from "cn"
import {
  inputGroupButtonClassName,
  inputGroupClassName,
  inputGroupControlClassName,
} from "@/components/ui/input"

const swapIconClassName =
  "col-start-1 row-start-1 opacity-0 transition-opacity motion-safe:blur-[3px] motion-safe:transition-[opacity,scale,filter] duration-(--duration-state) ease-(--easing-enter) data-shown:opacity-100 motion-safe:data-shown:blur-none motion-safe:not-data-shown:scale-30"

/**
 * Empty, it renders the input and the toggle, which a `Field` names. Without a
 * Field, write the parts out and give `PasswordInputControl` an `aria-label`.
 */
function PasswordInput({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof PasswordInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <PasswordInputPrimitive
      className={cn(inputGroupClassName, "pe-0.75", className)}
      {...props}
    >
      {children ?? (
        <>
          <PasswordInputControl />
          <PasswordInputToggle />
        </>
      )}
    </PasswordInputPrimitive>
  )
}

function PasswordInputControl({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof PasswordInputControlPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <PasswordInputControlPrimitive
      className={cn(inputGroupControlClassName, className)}
      {...props}
    />
  )
}

/** Keep its name the same in both states: `aria-pressed` says which it is. */
function PasswordInputToggle({
  className,
  children,
  "aria-label": label = "Show password",
  ...props
}: Omit<
  React.ComponentProps<typeof PasswordInputTogglePrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <PasswordInputTogglePrimitive
      aria-label={label}
      className={cn(inputGroupButtonClassName, className)}
      {...props}
    >
      {children ??
        ((state) => (
          // Both icons stay in the page and cross-fade, so the swap can reverse.
          <span aria-hidden="true" className="grid place-items-center">
            <EyeIcon
              data-shown={!state.visible || undefined}
              className={swapIconClassName}
            />
            <EyeOffIcon
              data-shown={state.visible || undefined}
              className={swapIconClassName}
            />
          </span>
        ))}
    </PasswordInputTogglePrimitive>
  )
}

export {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
  createPasswordInputController,
}
