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
        // A control sits on the first line, so a label that wraps keeps it beside its start.
        // A default switch is taller than the line, so the text moves down to its middle.
        // In a disabled Field the label dims, so a control it wraps must not dim a second time.
        "flex items-center gap-2 text-sm wrap-anywhere select-none group-has-[>:disabled]/field:opacity-50 group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 group-data-disabled/field:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-[disabled]:cursor-not-allowed peer-data-[disabled]:opacity-50 has-[>:is([data-slot=checkbox],[data-slot=radio],[data-slot=switch])]:items-start has-[>:is(a,b,strong,em,code)]:not-has-[>[data-slot]]:block has-[>[data-slot=switch][data-size=default]]:pt-[calc((1.25rem-1lh)/2)] group-data-disabled/field:*:data-disabled:opacity-100! [&>:is([data-slot=checkbox],[data-slot=radio],[data-slot=switch][data-size=sm])]:mt-[calc((1lh-1rem)/2)] [&>[data-slot=switch][data-size=default]]:mt-[calc((1lh-1.25rem)/2)]",
        className
      )}
      {...props}
    />
  )
}

export { Label }
