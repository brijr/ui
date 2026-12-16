import * as React from "react"
import {
  OTPInput as OTPInputPrimitive,
  OTPInputGroup as OTPInputGroupPrimitive,
  OTPInputSeparator as OTPInputSeparatorPrimitive,
  OTPInputSlot as OTPInputSlotPrimitive,
  createOTPInputController,
} from "@ui-sdk/react/otp-input"
import { MinusIcon } from "lucide-react"
import { cn } from "cn"

function InputOTP({
  className,
  ...props
}: Omit<React.ComponentProps<typeof OTPInputPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <OTPInputPrimitive
      className={cn(
        "group/input-otp isolate flex w-fit max-w-full items-center gap-2 **:disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function InputOTPGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof OTPInputGroupPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <OTPInputGroupPrimitive
      className={cn(
        // Columns of up to 40px that share what is left, so the slots narrow
        // even where the code sizes its own box, like a column with items-start.
        "grid min-w-0 auto-cols-[minmax(0,2.5rem)] grid-flow-col items-center gap-1 sm:gap-2",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  className,
  ...props
}: Omit<React.ComponentProps<typeof OTPInputSlotPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <OTPInputSlotPrimitive
      className={cn(
        "relative flex h-10 min-w-0 items-center justify-center rounded-lg border border-input bg-transparent text-base outline-none group-has-[[aria-invalid=true]]/input-otp:border-destructive group-has-[[aria-invalid=true]]/input-otp:ring-3 group-has-[[aria-invalid=true]]/input-otp:ring-destructive/20 group-has-[input:read-only:not(:disabled)]/input-otp:bg-muted/50 data-[fake-caret]:after:absolute data-[fake-caret]:after:h-4 data-[fake-caret]:after:w-px data-[fake-caret]:after:animate-caret-blink data-[fake-caret]:after:bg-foreground motion-reduce:data-[fake-caret]:after:animate-none dark:bg-input/30 dark:group-has-[[aria-invalid=true]]/input-otp:ring-destructive/40 pointer-coarse:h-11 pointer-fine:text-sm data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80 data-active:z-1 data-active:border-ring data-active:ring-3 data-active:ring-ring/50 group-has-[[aria-invalid=true]]/input-otp:data-active:ring-destructive/60 dark:group-has-[[aria-invalid=true]]/input-otp:data-active:ring-destructive/70",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSeparator({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof OTPInputSeparatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <OTPInputSeparatorPrimitive
      className={cn("text-muted-foreground", className)}
      {...props}
    >
      {children ?? <MinusIcon className="size-4" />}
    </OTPInputSeparatorPrimitive>
  )
}

export {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  createOTPInputController,
}
