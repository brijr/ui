import * as React from "react"
import { Label as LabelPrimitive } from "@ui-sdk/react/label"
import { cn } from "cn"

function Label({
  className,
  ...props
}: Omit<React.ComponentProps<typeof LabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <LabelPrimitive
      className={cn(
        // Text around a link stays one line of text. A control or an icon gets a gap.
        // In a disabled Field the label dims, so a control it wraps must not dim a second time.
        "flex items-center gap-2 text-sm wrap-anywhere select-none group-has-[>:disabled]/field:opacity-50 group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 group-data-disabled/field:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-[disabled]:cursor-not-allowed peer-data-[disabled]:opacity-50 has-[>:is(a,b,strong,em,code)]:not-has-[>[data-slot]]:block group-data-disabled/field:*:data-disabled:opacity-100!",
        className
      )}
      {...props}
    />
  )
}

export { Label }
