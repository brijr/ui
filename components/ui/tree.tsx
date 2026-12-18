import * as React from "react"
import {
  Tree as TreePrimitive,
  TreeGroup as TreeGroupPrimitive,
  TreeItem as TreeItemPrimitive,
  TreeItemCheckbox as TreeItemCheckboxPrimitive,
  TreeItemIndicator as TreeItemIndicatorPrimitive,
  TreeItemLabel as TreeItemLabelPrimitive,
  createTreeController,
  treeFromPaths,
  visibleTreeRows,
  type TreeItemData,
  type TreeMode,
  type TreeProps,
} from "@ui-sdk/react/tree"
import { CheckIcon, ChevronRightIcon, MinusIcon } from "lucide-react"
import { cn } from "cn"

/**
 * With no children it renders `items` (or `paths`) as styled rows, with a
 * checkbox on each when `checkable`.
 */
function Tree<Mode extends TreeMode = "single">({
  className,
  children,
  items,
  paths,
  checkable,
  ...props
}: Omit<TreeProps<Mode>, "className"> & {
  className?: string
}) {
  return (
    <TreePrimitive<Mode>
      items={items}
      paths={paths}
      checkable={checkable}
      className={cn(
        // With no branch anywhere, leaves drop the gutter that lines them up
        // under a branch's chevron.
        "flex w-full min-w-0 flex-col gap-px text-sm [&:not(:has([data-slot=tree-label][data-branch]))_[data-slot=tree-label]]:ps-2",
        className
      )}
      {...props}
    >
      {children ??
        ((items ?? paths) ? (
          <TreeItems
            items={items ?? treeFromPaths(paths ?? [])}
            checkable={checkable}
          />
        ) : null)}
    </TreePrimitive>
  )
}

function TreeItem({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TreeItemPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TreeItemPrimitive
      className={cn(
        // Focus stays on the item, which holds its children too, so its own
        // row draws the ring. Groups opened from the keyboard, with the arrow
        // keys, open at once.
        "outline-none [&:focus-visible_[data-slot=tree-group]]:duration-0 [&:focus-visible_[data-slot=tree-indicator]]:duration-0 [&:focus-visible>[data-slot=tree-label]]:ring-3 [&:focus-visible>[data-slot=tree-label]]:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function TreeItemLabel({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TreeItemLabelPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TreeItemLabelPrimitive
      className={cn(
        // Rows indent by --tree-level. A leaf skips the indicator's width, so
        // its text lines up with its sibling branches'.
        "flex w-full min-w-0 cursor-default items-center gap-1.5 rounded-md py-1.5 ps-[calc((var(--tree-level,1)_-_1)*1rem_+_0.5rem)] pe-2 text-start outline-none select-none ring-inset not-data-[branch]:ps-[calc((var(--tree-level,1)_-_1)*1rem_+_1.875rem)] hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground data-[current]:bg-accent data-[current]:text-accent-foreground data-[pending]:cursor-progress data-[selected]:bg-accent data-[selected]:text-accent-foreground forced-colors:data-[current]:bg-[Highlight] forced-colors:data-[current]:text-[HighlightText] forced-colors:data-[current]:outline-[HighlightText]! forced-colors:data-[current]:forced-color-adjust-none forced-colors:data-[selected]:bg-[Highlight] forced-colors:data-[selected]:text-[HighlightText] forced-colors:data-[selected]:outline-[HighlightText]! forced-colors:data-[selected]:forced-color-adjust-none pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [&>span]:min-w-0 [&>span]:truncate",
        className
      )}
      {...props}
    />
  )
}

function TreeItemIndicator({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof TreeItemIndicatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TreeItemIndicatorPrimitive
      className={cn(
        "relative flex size-4 shrink-0 items-center justify-center text-muted-foreground duration-(--duration-layout-exit) ease-(--easing-move) data-[expanded]:rotate-90 data-[expanded]:duration-(--duration-layout) motion-safe:transition-[rotate] rtl:rotate-180 pointer-coarse:me-2 pointer-coarse:after:absolute pointer-coarse:after:-inset-3.5",
        className
      )}
      {...props}
    >
      {children ?? <ChevronRightIcon aria-hidden="true" />}
    </TreeItemIndicatorPrimitive>
  )
}

function TreeItemCheckbox({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof TreeItemCheckboxPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TreeItemCheckboxPrimitive
      className={cn(
        "group/tree-checkbox relative flex size-4 shrink-0 items-center justify-center rounded-xs border border-control transition-colors [--primary-foreground:var(--brand-foreground)] [--primary:var(--brand)] data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground dark:bg-input/30 dark:data-[indeterminate]:bg-primary pointer-coarse:mx-2 pointer-coarse:after:absolute pointer-coarse:after:-inset-3.5 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <CheckIcon
            aria-hidden="true"
            className="hidden size-3.5 text-current group-data-checked/tree-checkbox:block"
          />
          <MinusIcon
            aria-hidden="true"
            className="hidden size-3.5 text-current group-data-[indeterminate]/tree-checkbox:block"
          />
        </>
      )}
    </TreeItemCheckboxPrimitive>
  )
}

function TreeGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TreeGroupPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TreeGroupPrimitive
      className={cn(
        "flex h-(--tree-group-height) flex-col gap-px overflow-hidden pt-px transition-[opacity] duration-(--duration-state) ease-(--easing-state) data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-safe:transition-[height,opacity] motion-safe:duration-(--duration-layout) motion-safe:ease-(--easing-enter) motion-safe:data-ending-style:duration-(--duration-layout-exit)",
        className
      )}
      {...props}
    />
  )
}

/**
 * Splits a file name before its extension, so a name cut short still shows
 * what kind of file it is. Dotfiles, names without an extension and tails
 * that hold a space or run past five letters stay whole.
 */
function splitExtension(label: string) {
  const dot = label.lastIndexOf(".")
  if (dot < 1 || label.length - dot > 6 || /\s/.test(label.slice(dot))) {
    return [label, ""]
  }
  return [label.slice(0, dot), label.slice(dot)]
}

/** Renders data items as styled rows. `Tree` uses it when it has no children. */
function TreeItems({
  items,
  checkable,
}: {
  items: TreeItemData[]
  checkable?: boolean
}) {
  return (
    <>
      {items.map((item) => {
        const [stem, extension] = splitExtension(item.label)
        return (
          <TreeItem
            key={item.value}
            value={item.value}
            label={item.label}
            disabled={item.disabled}
          >
            <TreeItemLabel
              render={item.href ? <a href={item.href} /> : undefined}
            >
              {item.children ? <TreeItemIndicator /> : null}
              {checkable ? <TreeItemCheckbox /> : null}
              {/* The name keeps its own direction, so a Latin file name on
                a right-to-left page still loses its end, not its start. */}
              <span title={item.label} dir="auto" className="flex">
                <span className="truncate">{stem}</span>
                {extension ? (
                  <span className="shrink-0">{extension}</span>
                ) : null}
              </span>
            </TreeItemLabel>
            {item.children ? (
              <TreeGroup>
                <TreeItems items={item.children} checkable={checkable} />
              </TreeGroup>
            ) : null}
          </TreeItem>
        )
      })}
    </>
  )
}

export {
  Tree,
  TreeItem,
  TreeItemLabel,
  TreeItemIndicator,
  TreeItemCheckbox,
  TreeGroup,
  TreeItems,
  createTreeController,
  treeFromPaths,
  visibleTreeRows,
  type TreeItemData,
}
