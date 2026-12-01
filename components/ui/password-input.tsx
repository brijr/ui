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
        ((state) =>
          state.visible ? (
            <EyeOffIcon aria-hidden="true" />
          ) : (
            <EyeIcon aria-hidden="true" />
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
