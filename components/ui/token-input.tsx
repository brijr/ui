"use client"

import * as React from "react"
import { mergeProps } from "@ui-sdk/react/primitive"
import {
  TokenInput as TokenInputPrimitive,
  TokenInputEditor as TokenInputEditorPrimitive,
  TokenInputToken as TokenInputTokenPrimitive,
  TokenInputTokenRemove as TokenInputTokenRemovePrimitive,
  createTokenInputController,
  fromText,
  toLabel,
  toText,
  type Token,
  type TokenInputValue,
} from "@ui-sdk/react/token-input"
import {
  TriggerMenu as TriggerMenuPrimitive,
  TriggerMenuContent as TriggerMenuContentPrimitive,
  TriggerMenuEmpty as TriggerMenuEmptyPrimitive,
  TriggerMenuGroup as TriggerMenuGroupPrimitive,
  TriggerMenuGroupLabel as TriggerMenuGroupLabelPrimitive,
  TriggerMenuItem as TriggerMenuItemPrimitive,
  TriggerMenuItemIcon as TriggerMenuItemIconPrimitive,
  TriggerMenuList as TriggerMenuListPrimitive,
  TriggerMenuSeparator as TriggerMenuSeparatorPrimitive,
  type TriggerMenuData,
  type TriggerMenuProps,
} from "@ui-sdk/react/trigger-menu"
import { type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"
import { cn } from "cn"
import { layoutMotion } from "@/lib/layout-motion"
import { badgeVariants } from "@/components/ui/badge"

/**
 * Holds the text and its tokens. Empty, it renders the editor, and each token
 * renders as a chip with a remove button unless you pass `renderToken`.
 */
function TokenInput({
  children,
  renderToken = defaultRenderToken,
  ...props
}: React.ComponentProps<typeof TokenInputPrimitive>) {
  return (
    <TokenInputPrimitive renderToken={renderToken} {...props}>
      {children ?? <TokenInputEditor />}
    </TokenInputPrimitive>
  )
}

function defaultRenderToken(token: Token) {
  return (
    <TokenInputToken>
      {/* A span, so a long label truncates and the × stays in the chip. */}
      <span title={token.label}>{token.label}</span>
      <TokenInputTokenRemove />
    </TokenInputToken>
  )
}

const moveTokenInputEditor = layoutMotion("token-input-host")

/**
 * The box people type in. It grows with its text, up to a height that then
 * scrolls. A `Field` names it; without one, pass `aria-label`.
 *
 * The server renders each token as its plain label, and the chip replaces it
 * on hydration. Until then the label takes the default chip's size, so the box
 * doesn't grow or rewrap when the chips arrive. If renderToken adds a leading
 * icon, put data-token-icons on the editor to reserve the icon and its gap.
 */
function TokenInputEditor({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TokenInputEditorPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TokenInputEditorPrimitive
      className={cn(
        "relative block max-h-40 min-h-9 w-full min-w-0 overflow-y-auto rounded-lg border border-input bg-transparent px-3 py-1.5 text-base/6 break-words whitespace-pre-wrap transition-colors outline-none [unicode-bidi:plaintext] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:ring-destructive/60 data-empty:before:pointer-events-none data-empty:before:absolute data-empty:before:text-muted-foreground data-empty:before:content-[attr(aria-placeholder)] data-readonly:bg-muted/50 dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:aria-invalid:focus-visible:ring-destructive/70 dark:data-readonly:bg-muted/50 pointer-coarse:py-2.25 pointer-fine:text-sm/6 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80 [&_[data-token-index]>span:first-child]:mx-px [&_[data-token-index]>span:first-child]:inline-flex [&_[data-token-index]>span:first-child]:h-5.5 [&_[data-token-index]>span:first-child]:max-w-[min(--spacing(60),calc(100%-2px))] [&_[data-token-index]>span:first-child]:items-center [&_[data-token-index]>span:first-child]:truncate [&_[data-token-index]>span:first-child]:rounded-4xl [&_[data-token-index]>span:first-child]:border [&_[data-token-index]>span:first-child]:border-transparent [&_[data-token-index]>span:first-child]:bg-secondary [&_[data-token-index]>span:first-child]:ps-2 [&_[data-token-index]>span:first-child]:pe-5.5 [&_[data-token-index]>span:first-child]:align-middle [&_[data-token-index]>span:first-child]:text-xs [&_[data-token-index]>span:first-child]:text-secondary-foreground data-readonly:[&_[data-token-index]>span:first-child]:pe-2 data-token-icons:[&_[data-token-index]>span:first-child]:ps-6 pointer-coarse:[&_[data-token-index]>span:first-child]:pe-7.5 data-disabled:[&_[data-token-index]>span:first-child]:pe-2",
        className
      )}
      {...mergeProps({ ref: moveTokenInputEditor }, props)}
    />
  )
}

/**
 * A token's chip, inside `renderToken`. Takes a Badge's `variant`. It shows
 * `data-selected` while selected, `data-pending` while it loads and
 * `data-unresolved` while it needs someone to choose. Its label span reads in
 * the direction of its own text, so a long name in the other direction still
 * shows its start.
 */
function TokenInputToken({
  className,
  variant = "secondary",
  ...props
}: Omit<React.ComponentProps<typeof TokenInputTokenPrimitive>, "className"> &
  VariantProps<typeof badgeVariants> & { className?: string }) {
  return (
    <TokenInputTokenPrimitive
      data-variant={variant}
      className={cn(
        badgeVariants({ variant }),
        "mx-px inline-flex h-5.5 max-w-[min(--spacing(60),calc(100%-2px))] cursor-default align-middle select-none has-[[data-slot=token-input-token-remove]:not([data-readonly],[data-disabled])]:pe-0.5 data-pending:cursor-progress data-pending:bg-muted data-pending:text-muted-foreground data-unresolved:bg-warning/10 data-unresolved:text-warning data-[selected]:ring-2 data-[selected]:ring-ring/50 dark:data-unresolved:bg-warning/20 forced-colors:data-[selected]:outline-2 forced-colors:data-[selected]:outline-[Highlight] forced-colors:data-[selected]:outline-solid [&>span]:[unicode-bidi:plaintext]",
        className
      )}
      {...props}
    />
  )
}

/**
 * The chip's × button. It is hidden from screen readers, who remove a token
 * with Backspace, and keeps focus in the editor.
 */
function TokenInputTokenRemove({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof TokenInputTokenRemovePrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TokenInputTokenRemovePrimitive
      className={cn(
        "relative inline-flex size-4 shrink-0 cursor-default items-center justify-center rounded-full opacity-70 transition-[opacity,background-color] not-data-disabled:not-data-readonly:hover:bg-foreground/10 not-data-disabled:not-data-readonly:hover:opacity-100 not-data-disabled:not-data-readonly:active:bg-foreground/10 not-data-disabled:not-data-readonly:active:opacity-100 data-readonly:hidden pointer-coarse:size-6 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-2.5 pointer-coarse:after:-start-5 pointer-coarse:after:end-0 data-disabled:hidden [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </TokenInputTokenRemovePrimitive>
  )
}

/**
 * Suggests tokens when someone types one of its `triggers`, like `@`. Put it
 * inside `TokenInput`. Empty, it renders the popup with the trigger's items.
 */
function TokenInputMenu<T = string>({
  children,
  ...props
}: TriggerMenuProps<T>) {
  return (
    <TriggerMenuPrimitive<T> {...props}>
      {children ?? <TokenInputMenuContent />}
    </TriggerMenuPrimitive>
  )
}

/** The popup at the caret. Empty, it renders the list. */
function TokenInputMenuContent({
  className,
  children,
  sideOffset = 6,
  ...props
}: Omit<
  React.ComponentProps<typeof TriggerMenuContentPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TriggerMenuContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        // Typing opens and closes this menu, often several times a word, so
        // it appears and goes at once instead of animating.
        "flex max-h-(--available-height) w-64 max-w-(--available-width) flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-(--elevation-popup) outline-none",
        className
      )}
      {...props}
    >
      {children ?? <TokenInputMenuList />}
    </TriggerMenuContentPrimitive>
  )
}

function renderItems(items: TriggerMenuData<unknown>): React.ReactNode {
  return items.map((item, index) => {
    if (typeof item === "string") {
      return (
        <TokenInputMenuItem key={item} value={item}>
          {item}
        </TokenInputMenuItem>
      )
    }
    if ("type" in item && item.type === "separator") {
      return <TokenInputMenuSeparator key={`separator-${index}`} />
    }
    if ("type" in item && item.type === "group") {
      return (
        <TokenInputMenuGroup key={`group-${item.label}`}>
          <TokenInputMenuLabel>{item.label}</TokenInputMenuLabel>
          {renderItems(item.items)}
        </TokenInputMenuGroup>
      )
    }
    return (
      <TokenInputMenuItem
        key={String(item.value)}
        value={item.value}
        label={item.label}
        disabled={item.disabled}
      >
        {item.label}
      </TokenInputMenuItem>
    )
  })
}

/** The suggestions. Empty, it renders the trigger's items. */
function TokenInputMenuList({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof TriggerMenuListPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TriggerMenuListPrimitive
      className={cn(
        "max-h-72 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain wrap-anywhere outline-none not-empty:p-1",
        className
      )}
      {...props}
    >
      {children ?? ((state) => renderItems(state.items))}
    </TriggerMenuListPrimitive>
  )
}

function TokenInputMenuItem<T = string>({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TriggerMenuItemPrimitive<T>>,
  "className"
> & {
  className?: string
}) {
  return (
    <TriggerMenuItemPrimitive<T>
      className={cn(
        // The label reads in the direction of its own text.
        "relative flex w-full cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none select-none [unicode-bidi:plaintext] not-data-disabled:not-data-highlighted:active:bg-accent not-data-disabled:not-data-highlighted:active:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground pointer-coarse:min-h-11 pointer-coarse:py-3 data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function TokenInputMenuItemIcon({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TriggerMenuItemIconPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TriggerMenuItemIconPrimitive
      className={cn(
        "flex shrink-0 items-center justify-center data-mirror:rtl:-scale-x-100",
        className
      )}
      {...props}
    />
  )
}

/** Shows while nothing matches, and keeps the popup open. */
function TokenInputMenuEmpty({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TriggerMenuEmptyPrimitive>, "className"> & {
  className?: string
}) {
  return (
    <TriggerMenuEmptyPrimitive
      className={cn(
        "text-sm text-muted-foreground not-empty:px-3 not-empty:py-2.5",
        className
      )}
      {...props}
    />
  )
}

function TokenInputMenuGroup({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TriggerMenuGroupPrimitive>, "className"> & {
  className?: string
}) {
  return <TriggerMenuGroupPrimitive className={className} {...props} />
}

function TokenInputMenuLabel({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TriggerMenuGroupLabelPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TriggerMenuGroupLabelPrimitive
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function TokenInputMenuSeparator({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof TriggerMenuSeparatorPrimitive>,
  "className"
> & {
  className?: string
}) {
  return (
    <TriggerMenuSeparatorPrimitive
      className={cn(
        "pointer-events-none -mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none",
        className
      )}
      {...props}
    />
  )
}

export {
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  TokenInputMenu,
  TokenInputMenuContent,
  TokenInputMenuList,
  TokenInputMenuItem,
  TokenInputMenuItemIcon,
  TokenInputMenuEmpty,
  TokenInputMenuGroup,
  TokenInputMenuLabel,
  TokenInputMenuSeparator,
  createTokenInputController,
  fromText,
  toLabel,
  toText,
  type Token,
  type TokenInputValue,
}
