import type { ComponentType } from "react"

import AccountMenu from "./account-menu"
import ApiKeys from "./api-keys"
import Appearance from "./appearance"
import Article from "./article"
import Assign from "./assign"
import Assistant from "./assistant"
import BulkActions from "./bulk-actions"
import Changelog from "./changelog"
import CodeAnswer from "./code-answer"
import CommandMenu from "./command-menu"
import Comments from "./comments"
import DeleteProject from "./delete-project"
import Faq from "./faq"
import Feedback from "./feedback"
import Files from "./files"
import FilterList from "./filter-list"
import Formatting from "./formatting"
import Gallery from "./gallery"
import Integrations from "./integrations"
import InvitePeople from "./invite-people"
import Invoices from "./invoices"
import Issue from "./issue"
import LandingHero from "./landing-hero"
import NewMeeting from "./new-meeting"
import Newsletter from "./newsletter"
import NotificationSettings from "./notification-settings"
import OrderSummary from "./order-summary"
import Orders from "./orders"
import PaymentFailed from "./payment-failed"
import PlanPicker from "./plan-picker"
import Profile from "./profile"
import PromoCode from "./promo-code"
import Receipt from "./receipt"
import RecoveryCodes from "./recovery-codes"
import Region from "./region"
import ReportRange from "./report-range"
import Review from "./review"
import Rewrite from "./rewrite"
import Roles from "./roles"
import Schedule from "./schedule"
import SendReport from "./send-report"
import Sessions from "./sessions"
import SetupChecklist from "./setup-checklist"
import ShareLink from "./share-link"
import Shortcuts from "./shortcuts"
import SignIn from "./sign-in"
import SiteNav from "./site-nav"
import SpendLimit from "./spend-limit"
import Summary from "./summary"
import Tasks from "./tasks"
import TeamMembers from "./team-members"
import UploadFiles from "./upload"
import Usage from "./usage"
import VerifyCode from "./verify-code"

export type Example = {
  /** The file name in this folder, without `.tsx`. */
  name: string
  title: string
  Component: ComponentType
}

const all = {
  "account-menu": { title: "Account menu", Component: AccountMenu },
  "api-keys": { title: "API keys", Component: ApiKeys },
  appearance: { title: "Appearance", Component: Appearance },
  article: { title: "Article", Component: Article },
  assign: { title: "Assign", Component: Assign },
  assistant: { title: "Assistant", Component: Assistant },
  "bulk-actions": { title: "Bulk actions", Component: BulkActions },
  changelog: { title: "Changelog", Component: Changelog },
  "code-answer": { title: "Code answer", Component: CodeAnswer },
  "command-menu": { title: "Command menu", Component: CommandMenu },
  comments: { title: "Comments", Component: Comments },
  "delete-project": { title: "Delete project", Component: DeleteProject },
  faq: { title: "FAQ", Component: Faq },
  feedback: { title: "Feedback", Component: Feedback },
  files: { title: "Files", Component: Files },
  "filter-list": { title: "Filter a list", Component: FilterList },
  formatting: { title: "Formatting", Component: Formatting },
  gallery: { title: "Gallery", Component: Gallery },
  integrations: { title: "Integrations", Component: Integrations },
  "invite-people": { title: "Invite people", Component: InvitePeople },
  invoices: { title: "Invoices", Component: Invoices },
  issue: { title: "Issue", Component: Issue },
  "landing-hero": { title: "Landing hero", Component: LandingHero },
  "new-meeting": { title: "New meeting", Component: NewMeeting },
  newsletter: { title: "Newsletter", Component: Newsletter },
  "notification-settings": {
    title: "Notifications",
    Component: NotificationSettings,
  },
  "order-summary": { title: "Order", Component: OrderSummary },
  orders: { title: "Orders", Component: Orders },
  "payment-failed": { title: "Failed payment", Component: PaymentFailed },
  "plan-picker": { title: "Plan picker", Component: PlanPicker },
  profile: { title: "Profile", Component: Profile },
  "promo-code": { title: "Promo code", Component: PromoCode },
  receipt: { title: "Receipt", Component: Receipt },
  "recovery-codes": { title: "Recovery codes", Component: RecoveryCodes },
  region: { title: "Language and region", Component: Region },
  "report-range": { title: "Date range", Component: ReportRange },
  review: { title: "Review", Component: Review },
  rewrite: { title: "Rewrite with AI", Component: Rewrite },
  roles: { title: "Roles", Component: Roles },
  schedule: { title: "Schedule", Component: Schedule },
  "send-report": { title: "Send a report", Component: SendReport },
  sessions: { title: "Sessions", Component: Sessions },
  "setup-checklist": { title: "Setup checklist", Component: SetupChecklist },
  "share-link": { title: "Share link", Component: ShareLink },
  shortcuts: { title: "Shortcuts", Component: Shortcuts },
  "sign-in": { title: "Sign in", Component: SignIn },
  "site-nav": { title: "Site header", Component: SiteNav },
  "spend-limit": { title: "Spending limit", Component: SpendLimit },
  summary: { title: "Summary with sources", Component: Summary },
  tasks: { title: "Tasks", Component: Tasks },
  "team-members": { title: "Team members", Component: TeamMembers },
  upload: { title: "Upload", Component: UploadFiles },
  usage: { title: "Usage", Component: Usage },
  "verify-code": { title: "Verify code", Component: VerifyCode },
} satisfies Record<string, Omit<Example, "name">>

type Name = keyof typeof all

function lane(names: Name[]): Example[] {
  return names.map((name) => ({ name, ...all[name] }))
}

/**
 * The wall on /examples. Each list is one run of tiles, top to bottom, so a
 * tile that grows only moves the tiles under it. From 62rem the two columns
 * and the two halves of `last` (stacked) make three columns. From 40rem the
 * columns sit side by side above the halves. Below that every tile stacks in
 * this order. Keep the columns about as tall as both halves together, and the
 * halves about as tall as each other.
 */
export const exampleWall: {
  columns: [Example[], Example[]]
  last: [Example[], Example[]]
} = {
  columns: [
    lane([
      "sign-in",
      "verify-code",
      "account-menu",
      "profile",
      "team-members",
      "assign",
      "usage",
      "spend-limit",
      "promo-code",
      "command-menu",
      "tasks",
      "files",
      "new-meeting",
      "notification-settings",
      "appearance",
      "rewrite",
      "formatting",
      "review",
      "article",
    ]),
    lane([
      "gallery",
      "sessions",
      "share-link",
      "comments",
      "plan-picker",
      "receipt",
      "payment-failed",
      "order-summary",
      "bulk-actions",
      "upload",
      "issue",
      "integrations",
      "shortcuts",
      "api-keys",
      "code-answer",
      "summary",
      "newsletter",
      "site-nav",
      "feedback",
    ]),
  ],
  last: [
    lane([
      "landing-hero",
      "recovery-codes",
      "invite-people",
      "roles",
      "invoices",
      "orders",
      "report-range",
      "send-report",
    ]),
    lane([
      "filter-list",
      "schedule",
      "region",
      "delete-project",
      "setup-checklist",
      "assistant",
      "faq",
      "changelog",
    ]),
  ],
}

/** Every example once, in the order a single column reads them. */
export const examples: Example[] = [
  ...exampleWall.columns,
  ...exampleWall.last,
].flat()

const placed = new Set(examples.map(({ name }) => name))
if (placed.size !== examples.length || placed.size !== Object.keys(all).length)
  throw new Error("Place every example in the wall exactly once.")
