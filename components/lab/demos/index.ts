import type { ComponentType } from "react"

import AccordionDemo from "./accordion"
import AlertDemo from "./alert"
import AlertDialogDemo from "./alert-dialog"
import AspectRatioDemo from "./aspect-ratio"
import AvatarDemo from "./avatar"
import BadgeDemo from "./badge"
import BreadcrumbDemo from "./breadcrumb"
import ButtonDemo from "./button"
import CardDemo from "./card"
import CheckboxDemo from "./checkbox"
import CollapsibleDemo from "./collapsible"
import ContextMenuDemo from "./context-menu"
import DialogDemo from "./dialog"
import DropdownMenuDemo from "./dropdown-menu"
import FieldDemo from "./field"
import HoverCardDemo from "./hover-card"
import InputDemo from "./input"
import InputOtpDemo from "./input-otp"
import LabelDemo from "./label"
import MenubarDemo from "./menubar"
import NavigationMenuDemo from "./navigation-menu"
import PaginationDemo from "./pagination"
import PopoverDemo from "./popover"
import ProgressDemo from "./progress"
import RadioGroupDemo from "./radio-group"
import ScrollAreaDemo from "./scroll-area"
import SelectDemo from "./select"
import SeparatorDemo from "./separator"
import SheetDemo from "./sheet"
import SkeletonDemo from "./skeleton"
import SliderDemo from "./slider"
import SwitchDemo from "./switch"
import TableDemo from "./table"
import TabsDemo from "./tabs"
import TextareaDemo from "./textarea"
import ToggleDemo from "./toggle"
import ToggleGroupDemo from "./toggle-group"
import TooltipDemo from "./tooltip"

export type LabEntry = {
  name: string
  title: string
  /** Popup components whose first example can be held open with the pin. */
  pin?: boolean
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
  { name: "card", title: "Card", Demo: CardDemo },
  { name: "checkbox", title: "Checkbox", Demo: CheckboxDemo },
  { name: "collapsible", title: "Collapsible", Demo: CollapsibleDemo },
  { name: "context-menu", title: "Context Menu", Demo: ContextMenuDemo },
  { name: "dialog", title: "Dialog", Demo: DialogDemo },
  {
    name: "dropdown-menu",
    title: "Dropdown Menu",
    pin: true,
    Demo: DropdownMenuDemo,
  },
  { name: "field", title: "Field", Demo: FieldDemo },
  { name: "hover-card", title: "Hover Card", pin: true, Demo: HoverCardDemo },
  { name: "input", title: "Input", Demo: InputDemo },
  { name: "input-otp", title: "Input OTP", Demo: InputOtpDemo },
  { name: "label", title: "Label", Demo: LabelDemo },
  { name: "menubar", title: "Menubar", pin: true, Demo: MenubarDemo },
  {
    name: "navigation-menu",
    title: "Navigation Menu",
    pin: true,
    Demo: NavigationMenuDemo,
  },
  { name: "pagination", title: "Pagination", Demo: PaginationDemo },
  { name: "popover", title: "Popover", pin: true, Demo: PopoverDemo },
  { name: "progress", title: "Progress", Demo: ProgressDemo },
  { name: "radio-group", title: "Radio Group", Demo: RadioGroupDemo },
  { name: "scroll-area", title: "Scroll Area", Demo: ScrollAreaDemo },
  { name: "select", title: "Select", pin: true, Demo: SelectDemo },
  { name: "separator", title: "Separator", Demo: SeparatorDemo },
  { name: "sheet", title: "Sheet", Demo: SheetDemo },
  { name: "skeleton", title: "Skeleton", Demo: SkeletonDemo },
  { name: "slider", title: "Slider", Demo: SliderDemo },
  { name: "switch", title: "Switch", Demo: SwitchDemo },
  { name: "table", title: "Table", Demo: TableDemo },
  { name: "tabs", title: "Tabs", Demo: TabsDemo },
  { name: "textarea", title: "Textarea", Demo: TextareaDemo },
  { name: "toggle", title: "Toggle", Demo: ToggleDemo },
  { name: "toggle-group", title: "Toggle Group", Demo: ToggleGroupDemo },
  { name: "tooltip", title: "Tooltip", pin: true, Demo: TooltipDemo },
]

export function getLabEntry(name: string) {
  return labEntries.find((entry) => entry.name === name)
}
