"use client"

import * as React from "react"
import { createInputHistory } from "@ui-sdk/core"
import {
  FileInput as FileInputPrimitive,
  FileInputDropzone as FileInputDropzonePrimitive,
  FileInputTrigger as FileInputTriggerPrimitive,
} from "@ui-sdk/react/file-input"
import {
  mergeProps,
  renderElement,
  type PartProps,
} from "@ui-sdk/react/primitive"
import {
  Textarea as TextareaPrimitive,
  createInputController,
} from "@ui-sdk/react/textarea"
import { type VariantProps } from "class-variance-authority"
import { ArrowUpIcon, PaperclipIcon, SquareIcon } from "lucide-react"
import { cn } from "cn"
import { resizeText } from "@/lib/layout-motion"
import { Button, buttonVariants } from "@/components/ui/button"
import { FileInputItem, FileInputList } from "@/components/ui/file-input"
import { inputGroupClassName } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

type PromptInputStatus = "ready" | "submitted" | "streaming" | "error"
type PromptInputMessage = { text: string; files: File[] }

type PromptInputAttachmentLimits = Pick<
  React.ComponentProps<typeof FileInputPrimitive>,
  "accept" | "maxFiles" | "maxSize" | "minSize" | "validate" | "onReject"
>

type PromptInputContextValue = {
  value: string
  setValue: (value: string) => void
  controller: ReturnType<typeof createInputController>
  onHistoryKey: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void
  attachments: boolean
  disabled: boolean
  busy: boolean
  empty: boolean
  onStop?: () => void
  /** Set by the text area. Runs as a message is sent, before the field clears. */
  onSendRef: React.RefObject<(() => void) | null>
}

const PromptInputContext = React.createContext<PromptInputContextValue | null>(
  null
)

function usePromptInput() {
  const context = React.useContext(PromptInputContext)
  if (!context) throw new Error("PromptInput parts go inside a PromptInput.")
  return context
}

/**
 * Where someone writes to the assistant. Empty, it renders a text area, a send
 * button, and the attachment parts when `attachments` is set.
 */
function PromptInput({
  className,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  files: filesProp,
  onFilesChange,
  onSubmit,
  onStop,
  status = "ready",
  disabled = false,
  history,
  attachments = false,
  children,
  ...props
}: Omit<
  PartProps<"form">,
  "defaultValue" | "onSubmit" | "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  files?: File[]
  onFilesChange?: (files: File[]) => void
  /**
   * Sends. The field clears at once. Return a Promise that resolves to `false`,
   * or rejects, and what was typed comes back.
   */
  onSubmit?: (message: PromptInputMessage) => void | Promise<unknown>
  /** Stops the reply. With it, the send button becomes a stop button. */
  onStop?: () => void
  status?: PromptInputStatus
  disabled?: boolean
  /** What was sent before, oldest first. ArrowUp brings it back. */
  history?: readonly string[]
  /** Takes files. An object sets their limits. */
  attachments?: boolean | PromptInputAttachmentLimits
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const [innerFiles, setInnerFiles] = React.useState<File[]>([])
  const value = valueProp ?? innerValue
  const files = filesProp ?? innerFiles
  const busy = status === "submitted" || status === "streaming"
  const empty = value.trim() === "" && files.length === 0

  function setValue(next: string) {
    setInnerValue(next)
    onValueChange?.(next)
  }

  function setFiles(next: File[]) {
    setInnerFiles(next)
    onFilesChange?.(next)
  }

  // The latest of each, for what runs later: a history key or a failed send.
  const latest = React.useRef({ value, files, history, setValue, setFiles })
  React.useLayoutEffect(() => {
    latest.current = { value, files, history, setValue, setFiles }
  })

  const [controller] = React.useState(createInputController)
  const pastRef = React.useRef<ReturnType<
    typeof createInputHistory<string>
  > | null>(null)

  function onHistoryKey(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (!history) return
    pastRef.current ??= createInputHistory<string>({
      entries: () => latest.current.history,
      read: () => latest.current.value,
      write: (next) => controller.setValue(next),
    })
    pastRef.current.keydown(event.nativeEvent)
  }

  const lastSend = React.useRef(0)
  const onSendRef = React.useRef<(() => void) | null>(null)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy || disabled || empty) return
    const send = ++lastSend.current
    const sent = { text: value.trim(), files }
    const result = onSubmit?.(sent)
    if (sent.text) onSendRef.current?.()
    setValue("")
    if (files.length > 0) setFiles([])
    pastRef.current?.reset()
    if (!result) return

    const restore = () => {
      // A second submission also clears the field. An earlier failure
      // must not fill that empty space with the wrong draft.
      if (send !== lastSend.current) return
      const now = latest.current
      // Keep the next message, if one was started. The two never mix.
      if (now.value !== "" || now.files.length > 0) return
      now.setValue(value)
      if (files.length > 0) now.setFiles(files)
    }
    Promise.resolve(result).then(
      (outcome) => {
        if (outcome === false) restore()
      },
      (error: unknown) => {
        restore()
        throw error
      }
    )
  }

  const context: PromptInputContextValue = {
    value,
    setValue,
    controller,
    onHistoryKey,
    attachments: attachments !== false,
    disabled,
    busy,
    empty,
    onStop,
    onSendRef,
  }

  const content = children ?? (
    <>
      {attachments ? <PromptInputAttachments /> : null}
      <PromptInputTextarea />
      <PromptInputFooter>
        <PromptInputTools>
          {attachments ? <PromptInputAttach /> : null}
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputFooter>
    </>
  )
  const box = {
    "data-disabled": disabled || undefined,
    className: cn(
      inputGroupClassName,
      "h-auto cursor-text flex-col items-stretch rounded-2xl bg-card data-drag-accept:border-ring data-drag-accept:bg-muted/50 data-drag-reject:border-destructive data-drag-reject:bg-destructive/10 dark:data-drag-accept:bg-muted/50 dark:data-drag-reject:bg-destructive/20 data-disabled:**:data-disabled:opacity-100"
    ),
    onMouseDown: (event: React.MouseEvent<HTMLDivElement>) => {
      // The box's own space, not a control in it.
      const box = event.currentTarget
      const control = (event.target as Element).closest(
        "button, a, input, textarea, select, label, [role], [tabindex]"
      )
      if (control && control !== box && box.contains(control)) return
      event.preventDefault()
      controller.focus()
    },
  }

  return (
    <PromptInputContext.Provider value={context}>
      <PromptInputForm
        data-slot="prompt-input"
        data-status={status}
        className={cn("w-full min-w-0", className)}
        onSubmit={submit}
        {...props}
      >
        {attachments ? (
          <FileInputPrimitive
            {...(attachments === true ? undefined : attachments)}
            multiple
            value={files}
            onValueChange={setFiles}
            disabled={disabled}
          >
            <FileInputDropzonePrimitive {...box}>
              {content}
            </FileInputDropzonePrimitive>
          </FileInputPrimitive>
        ) : (
          <div {...box}>{content}</div>
        )}
      </PromptInputForm>
    </PromptInputContext.Provider>
  )
}

function PromptInputForm({ render, ...props }: PartProps<"form">) {
  return renderElement("form", props, render)
}

const touchQuery = "(hover: none) and (pointer: coarse)"

function useTouch() {
  return React.useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(touchQuery)
      media.addEventListener("change", notify)
      return () => media.removeEventListener("change", notify)
    },
    () => window.matchMedia(touchQuery).matches,
    () => false
  )
}

/**
 * Enter sends and Shift+Enter adds a line. On a touch keyboard, which has no
 * Shift+Enter, Enter adds a line and the button sends.
 */
function PromptInputTextarea({
  className,
  "aria-label": label = "Message",
  placeholder = "Send a message…",
  onKeyDown,
  ...props
}: Omit<
  React.ComponentProps<typeof TextareaPrimitive>,
  | "className"
  | "children"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "controller"
  | "onSubmit"
  | "submitShortcut"
> & {
  className?: string
}) {
  const { value, setValue, controller, onHistoryKey, disabled, onSendRef } =
    usePromptInput()
  const touch = useTouch()
  const [field, setField] = React.useState<HTMLTextAreaElement | null>(null)
  const [sent, setSent] = React.useState<SentText | null>(null)

  // The sent words stay where they were for a moment and fade, while the
  // field under them is already empty and ready for the next message.
  React.useLayoutEffect(() => {
    if (!field) return
    onSendRef.current = () => {
      setSent((last) => ({
        id: (last?.id ?? 0) + 1,
        text: field.value,
        scroll: field.scrollTop,
        top: field.offsetTop,
        left: field.offsetLeft,
        width: field.offsetWidth,
        height: field.offsetHeight,
      }))
    }
    return () => {
      onSendRef.current = null
    }
  }, [field, onSendRef])

  return (
    <>
      <TextareaPrimitive
        autoResize
        rows={1}
        aria-label={label}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onValueChange={(next) => setValue(next)}
        controller={controller}
        submitShortcut={touch ? "mod+enter" : "enter"}
        // The return key on a touch keyboard says Send only when it sends.
        enterKeyHint={touch ? undefined : "send"}
        // The placeholder waits for the sent words to fade.
        data-sent={sent ? "" : undefined}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (!event.defaultPrevented) onHistoryKey(event)
        }}
        className={cn(
          "max-h-64 min-h-11 w-full resize-none overflow-y-auto bg-transparent px-4 pt-3 pb-1 text-base leading-relaxed outline-none [unicode-bidi:plaintext] placeholder:text-muted-foreground placeholder:transition-colors disabled:cursor-not-allowed data-sent:placeholder:text-transparent pointer-fine:text-sm",
          className
        )}
        {...mergeProps({ ref: resizeText }, { ref: setField }, props)}
      />
      {sent ? <SentGhost key={sent.id} sent={sent} onDone={setSent} /> : null}
    </>
  )
}

type SentText = {
  id: number
  text: string
  scroll: number
  top: number
  left: number
  width: number
  height: number
}

/** A copy of the words just sent, laid over the field as they fade out. */
function SentGhost({
  sent,
  onDone,
}: {
  sent: SentText
  onDone: (next: null) => void
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const ghost = ref.current
    if (!ghost) return
    ghost.scrollTop = sent.scroll
    // Gone when the fade ends, or at once if nothing fades.
    let live = true
    Promise.all(ghost.getAnimations().map((fade) => fade.finished)).then(
      () => live && onDone(null),
      () => {}
    )
    return () => {
      live = false
    }
  }, [sent, onDone])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="prompt-input-sent"
      style={
        {
          "--sent-top": `${sent.top}px`,
          "--sent-left": `${sent.left}px`,
          "--sent-width": `${sent.width}px`,
          "--sent-height": `${sent.height}px`,
        } as React.CSSProperties
      }
      className="pointer-events-none absolute top-(--sent-top) left-(--sent-left) h-(--sent-height) w-(--sent-width) overflow-hidden px-4 pt-3 pb-1 text-base leading-relaxed wrap-break-word whitespace-pre-wrap opacity-0 transition-opacity duration-(--duration-popup-exit) ease-(--easing-enter) [unicode-bidi:plaintext] starting:opacity-100 pointer-fine:text-sm"
    >
      {sent.text}
    </div>
  )
}

/** The row under the text. */
function PromptInputFooter({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "prompt-input-footer",
      className: cn(
        "flex min-w-0 items-center justify-between gap-2 p-2 pointer-coarse:gap-3",
        className
      ),
      ...props,
    },
    render
  )
}

function PromptInputTools({
  className,
  render,
  ...props
}: Omit<PartProps<"div">, "className"> & { className?: string }) {
  return renderElement(
    "div",
    {
      "data-slot": "prompt-input-tools",
      className: cn(
        "flex min-w-0 flex-wrap items-center gap-1 text-muted-foreground pointer-coarse:gap-3",
        className
      ),
      ...props,
    },
    render
  )
}

/** Opens the file picker. Needs `attachments` on the PromptInput. */
function PromptInputAttach({
  className,
  variant = "ghost",
  size = "icon-sm",
  children,
  "aria-label": label = "Attach files",
  ...props
}: Omit<React.ComponentProps<typeof FileInputTriggerPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string }) {
  if (!usePromptInput().attachments) return null

  return (
    <FileInputTriggerPrimitive
      aria-label={label}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children ?? <PaperclipIcon aria-hidden="true" />}
    </FileInputTriggerPrimitive>
  )
}

/** The files waiting to be sent. */
function PromptInputAttachments({
  className,
  children,
  "aria-label": label = "Attachments",
  ...props
}: React.ComponentProps<typeof FileInputList>) {
  if (!usePromptInput().attachments) return null

  return (
    <FileInputList
      aria-label={label}
      className={cn("flex-row flex-wrap px-2 pt-2", className)}
      {...props}
    >
      {children ?? <FileInputItem className="w-auto max-w-64" />}
    </FileInputList>
  )
}

/**
 * Sends, or stops the reply while one is on its way. For a text button, give
 * it text and a `size` that isn't an icon's.
 */
function PromptInputSubmit({
  size = "icon-sm",
  sendLabel,
  stopLabel = "Stop",
  onClick,
  onKeyDown,
  onMouseDown,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof Button>,
  "type" | "disabled" | "aria-label" | "children"
> & {
  sendLabel?: string
  stopLabel?: string
  children?: React.ReactNode
}) {
  const { busy, empty, disabled, onStop } = usePromptInput()
  const stops = busy && onStop !== undefined
  // Text is its own name. An icon isn't.
  const text =
    typeof children === "string" ||
    (children != null && !size?.startsWith("icon"))

  return (
    <Button
      type="submit"
      size={size}
      aria-label={
        stops ? stopLabel : (sendLabel ?? (text ? undefined : "Send"))
      }
      disabled={disabled || (busy ? !stops : empty)}
      focusableWhenDisabled
      onClick={(event, details) => {
        onClick?.(event, details)
        if (event.defaultPrevented) return
        // The button changes meaning, so the second press of a double click
        // on Send isn't a Stop, or the other way around.
        const second = event.detail > 1
        if (busy || second) event.preventDefault()
        if (busy && !second) onStop?.()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        // Nor is Enter held down.
        if (event.repeat && event.key === "Enter") event.preventDefault()
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event)
        // Focus stays in the text, and a phone's keyboard stays up.
        if (event.button === 0) event.preventDefault()
      }}
      {...props}
    >
      {!text ? (
        <SubmitIcons
          shown={stops ? "stop" : busy ? "busy" : "send"}
          stoppable={onStop !== undefined}
        >
          {children ?? <ArrowUpIcon aria-hidden="true" />}
        </SubmitIcons>
      ) : stops ? (
        stopLabel
      ) : busy ? (
        <>
          <Spinner aria-hidden data-icon="inline-start" />
          {children}
        </>
      ) : (
        children
      )}
    </Button>
  )
}

/**
 * Send, the spinner and Stop share one cell and cross-fade, so the swap reads
 * as one control changing. Nothing unmounts, and a hidden spinner stops turning.
 */
function SubmitIcons({
  shown,
  stoppable,
  children,
}: {
  shown: "send" | "busy" | "stop"
  stoppable: boolean
  children: React.ReactNode
}) {
  const icon =
    "col-start-1 row-start-1 grid place-items-center opacity-0 transition-opacity motion-safe:blur-[3px] motion-safe:transition-[opacity,scale,filter] duration-(--duration-state) ease-(--easing-enter) motion-safe:scale-30 data-shown:opacity-100 motion-safe:data-shown:blur-none motion-safe:data-shown:scale-100"

  return (
    <span aria-hidden="true" className="grid place-items-center">
      <span data-shown={shown === "send" || undefined} className={icon}>
        {children}
      </span>
      {stoppable ? (
        <span data-shown={shown === "stop" || undefined} className={icon}>
          <SquareIcon className="size-3 fill-current" />
        </span>
      ) : (
        <span data-shown={shown === "busy" || undefined} className={icon}>
          <Spinner
            aria-hidden
            className={shown === "busy" ? undefined : "paused!"}
          />
        </span>
      )}
    </span>
  )
}

export {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputTools,
  PromptInputAttach,
  PromptInputAttachments,
  PromptInputSubmit,
  type PromptInputMessage,
  type PromptInputStatus,
}
