import type { ComponentType } from "react"

import AccordionDemo from "./accordion"
import AlertDemo from "./alert"
import AlertDialogDemo from "./alert-dialog"
import AspectRatioDemo from "./aspect-ratio"
import AvatarDemo from "./avatar"
import BadgeDemo from "./badge"
import BreadcrumbDemo from "./breadcrumb"
import ButtonDemo from "./button"
import CalendarDemo from "./calendar"
import CardDemo from "./card"
import ChatDemo from "./chat"
import CheckboxDemo from "./checkbox"
import CodeBlockDemo from "./code-block"
import CollapsibleDemo from "./collapsible"
import ComboboxDemo from "./combobox"
import CommandDemo from "./command"
import ContextMenuDemo from "./context-menu"
import ConversationDemo from "./conversation"
import CopyButtonDemo from "./copy-button"
import DatePickerDemo from "./date-picker"
import DialogDemo from "./dialog"
import DrawerDemo from "./drawer"
import DropdownMenuDemo from "./dropdown-menu"
import EmptyDemo from "./empty"
import FieldDemo from "./field"
import FileInputDemo from "./file-input"
import HoverCardDemo from "./hover-card"
import InputDemo from "./input"
import InputGroupDemo from "./input-group"
import InputOtpDemo from "./input-otp"
import KbdDemo from "./kbd"
import LabelDemo from "./label"
import MarkdownDemo from "./markdown"
import MenubarDemo from "./menubar"
import MessageDemo from "./message"
import NavigationMenuDemo from "./navigation-menu"
import NumberInputDemo from "./number-input"
import OverlayHostDemo from "./overlay-host"
import PaginationDemo from "./pagination"
import PasswordInputDemo from "./password-input"
import PopoverDemo from "./popover"
import ProgressDemo from "./progress"
import PromptInputDemo from "./prompt-input"
import RadioGroupDemo from "./radio-group"
import ResizableDemo from "./resizable"
import ScrollAreaDemo from "./scroll-area"
import SegmentedControlDemo from "./segmented-control"
import SelectDemo from "./select"
import SeparatorDemo from "./separator"
import SheetDemo from "./sheet"
import SkeletonDemo from "./skeleton"
import SliderDemo from "./slider"
import SpinnerDemo from "./spinner"
import SwitchDemo from "./switch"
import TableDemo from "./table"
import TabsDemo from "./tabs"
import TextareaDemo from "./textarea"
import ToastDemo from "./toast"
import ToggleDemo from "./toggle"
import ToggleGroupDemo from "./toggle-group"
import TooltipDemo from "./tooltip"

export type LabEntry = {
  name: string
  title: string
  /** Popup components whose first example can be held open with the pin. */
  pin?: boolean
  /** For an example built from several components: the ones to install. */
  parts?: string[]
  Demo: ComponentType
}

export const labEntries: LabEntry[] = [
  { name: "accordion", title: "Accordion", Demo: AccordionDemo },
  { name: "alert", title: "Alert", Demo: AlertDemo },
  { name: "alert-dialog", title: "Alert Dialog", Demo: AlertDialogDemo },
  { name: "aspect-ratio", title: "Aspect Ratio", Demo: AspectRatioDemo },
  { name: "avatar", title: "Avatar", Demo: AvatarDemo },
  { name: "badge", title: "Badge", Demo: BadgeDemo },
  { name: "breadcrumb", title: "Breadcrumb", Demo: BreadcrumbDemo },
  { name: "button", title: "Button", Demo: ButtonDemo },
  { name: "calendar", title: "Calendar", Demo: CalendarDemo },
  { name: "card", title: "Card", Demo: CardDemo },
  { name: "checkbox", title: "Checkbox", Demo: CheckboxDemo },
  { name: "code-block", title: "Code Block", Demo: CodeBlockDemo },
  { name: "collapsible", title: "Collapsible", Demo: CollapsibleDemo },
  { name: "combobox", title: "Combobox", pin: true, Demo: ComboboxDemo },
  { name: "command", title: "Command", Demo: CommandDemo },
  { name: "context-menu", title: "Context Menu", Demo: ContextMenuDemo },
  { name: "conversation", title: "Conversation", Demo: ConversationDemo },
  { name: "copy-button", title: "Copy Button", Demo: CopyButtonDemo },
  {
    name: "date-picker",
    title: "Date Picker",
    pin: true,
    Demo: DatePickerDemo,
  },
  { name: "dialog", title: "Dialog", Demo: DialogDemo },
  { name: "drawer", title: "Drawer", Demo: DrawerDemo },
  {
    name: "dropdown-menu",
    title: "Dropdown Menu",
    pin: true,
    Demo: DropdownMenuDemo,
  },
  { name: "empty", title: "Empty", Demo: EmptyDemo },
  { name: "field", title: "Field", Demo: FieldDemo },
  { name: "file-input", title: "File Input", Demo: FileInputDemo },
  { name: "hover-card", title: "Hover Card", pin: true, Demo: HoverCardDemo },
  { name: "input", title: "Input", Demo: InputDemo },
  { name: "input-group", title: "Input Group", Demo: InputGroupDemo },
  { name: "input-otp", title: "Input OTP", Demo: InputOtpDemo },
  { name: "kbd", title: "Kbd", Demo: KbdDemo },
  { name: "label", title: "Label", Demo: LabelDemo },
  { name: "markdown", title: "Markdown", Demo: MarkdownDemo },
  { name: "menubar", title: "Menubar", pin: true, Demo: MenubarDemo },
  { name: "message", title: "Message", Demo: MessageDemo },
  {
    name: "navigation-menu",
    title: "Navigation Menu",
    pin: true,
    Demo: NavigationMenuDemo,
  },
  { name: "number-input", title: "Number Input", Demo: NumberInputDemo },
  { name: "overlay-host", title: "Overlay Host", Demo: OverlayHostDemo },
  { name: "pagination", title: "Pagination", Demo: PaginationDemo },
  { name: "password-input", title: "Password Input", Demo: PasswordInputDemo },
  { name: "popover", title: "Popover", pin: true, Demo: PopoverDemo },
  { name: "progress", title: "Progress", Demo: ProgressDemo },
  { name: "prompt-input", title: "Prompt Input", Demo: PromptInputDemo },
  { name: "radio-group", title: "Radio Group", Demo: RadioGroupDemo },
  { name: "resizable", title: "Resizable", Demo: ResizableDemo },
  { name: "scroll-area", title: "Scroll Area", Demo: ScrollAreaDemo },
  {
    name: "segmented-control",
    title: "Segmented Control",
    Demo: SegmentedControlDemo,
  },
  { name: "select", title: "Select", pin: true, Demo: SelectDemo },
  { name: "separator", title: "Separator", Demo: SeparatorDemo },
  { name: "sheet", title: "Sheet", Demo: SheetDemo },
  { name: "skeleton", title: "Skeleton", Demo: SkeletonDemo },
  { name: "slider", title: "Slider", Demo: SliderDemo },
  { name: "spinner", title: "Spinner", Demo: SpinnerDemo },
  { name: "switch", title: "Switch", Demo: SwitchDemo },
  { name: "table", title: "Table", Demo: TableDemo },
  { name: "tabs", title: "Tabs", Demo: TabsDemo },
  { name: "textarea", title: "Textarea", Demo: TextareaDemo },
  { name: "toast", title: "Toast", Demo: ToastDemo },
  { name: "toggle", title: "Toggle", Demo: ToggleDemo },
  { name: "toggle-group", title: "Toggle Group", Demo: ToggleGroupDemo },
  { name: "tooltip", title: "Tooltip", pin: true, Demo: TooltipDemo },
  {
    name: "chat",
    title: "Chat",
    parts: ["conversation", "message", "markdown", "prompt-input"],
    Demo: ChatDemo,
  },
]

export function getLabEntry(name: string) {
  return labEntries.find((entry) => entry.name === name)
}
