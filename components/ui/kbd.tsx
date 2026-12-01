import { renderElement, type PartProps } from "@ui-sdk/react/primitive"
import { cn } from "cn"

function Kbd({
  className,
  render,
  ...props
}: Omit<PartProps<"kbd">, "className"> & { className?: string }) {
  return renderElement(
    "kbd",
    {
      "data-slot": "kbd",
      className: cn(
        // On a highlighted row or a tooltip it takes a surface that still shows.
        "pointer-events-none inline-flex h-5 w-fit min-w-5 shrink-0 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium tracking-normal whitespace-nowrap text-muted-foreground select-none in-data-highlighted:bg-background in-data-[slot=button]:bg-foreground/10 in-data-[slot=button]:text-current in-data-[slot=tooltip-content]:bg-primary-foreground/20 in-data-[slot=tooltip-content]:text-primary-foreground in-[.bg-primary]:bg-primary-foreground/20 in-[.bg-primary]:text-primary-foreground in-[[data-slot=button].text-destructive]:bg-background/60 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
        className
      ),
      ...props,
    },
    render
  )
}

/** A chord, like Ctrl + Shift + P, with one `Kbd` for each key. */
function KbdGroup({
  className,
  render,
  ...props
}: Omit<PartProps<"span">, "className"> & { className?: string }) {
  return renderElement(
    "span",
    {
      "data-slot": "kbd-group",
      className: cn(
        "inline-flex w-fit items-center gap-1 font-sans text-xs text-muted-foreground",
        className
      ),
      ...props,
    },
    render
  )
}

export { Kbd, KbdGroup }
