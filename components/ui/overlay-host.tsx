"use client"

import * as React from "react"
import {
  createConfirm,
  type ConfirmOptions as ConfirmOptionsPrimitive,
} from "@ui-sdk/react/alert-dialog"
import { OverlayHost as OverlayHostPrimitive } from "@ui-sdk/react/overlays"
import { cn } from "cn"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { renderToast, toastRegionClassName } from "@/components/ui/toast"

type ConfirmOptions = ConfirmOptionsPrimitive & {
  /** The agreeing button's variant. */
  variant?: "default" | "destructive"
}

/**
 * Asks a question from anywhere, and resolves `true` when someone agrees:
 * `if (await confirm({ title: "Delete Acme?", variant: "destructive" }))`.
 * Needs an `OverlayHost` on the page.
 */
const confirm = createConfirm<ConfirmOptions>()

function Question({
  title,
  description,
  confirmLabel = "Continue",
  cancelLabel = "Cancel",
  variant,
}: ConfirmOptions) {
  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>{title}</AlertDialogTitle>
      </AlertDialogHeader>
      {/* A long description scrolls and the buttons stay in view. The margin keeps the header's 6px gap. */}
      {description ? (
        <AlertDialogBody className="-mt-3.5">
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogBody>
      ) : null}
      <AlertDialogFooter>
        <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
        <AlertDialogAction variant={variant}>{confirmLabel}</AlertDialogAction>
      </AlertDialogFooter>
    </>
  )
}

/**
 * Renders what `toast()` and `confirm()` open. Mount it once, near the root.
 * A `ToastRegion` you place yourself takes over for its toaster.
 */
function OverlayHost({
  toast,
}: {
  /** Props for the toast region, like `side` and `align`. */
  toast?: Omit<
    NonNullable<React.ComponentProps<typeof OverlayHostPrimitive>["toast"]>,
    "className"
  > & { className?: string }
}) {
  return (
    <>
      <OverlayHostPrimitive
        toast={{
          ...toast,
          className: cn(toastRegionClassName, toast?.className),
          children: toast?.children ?? renderToast,
        }}
      />
      <AlertDialog controller={confirm.controller}>
        <AlertDialogContent<ConfirmOptions>>
          {(state) => (state.payload ? <Question {...state.payload} /> : null)}
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

export { OverlayHost, confirm, type ConfirmOptions }
