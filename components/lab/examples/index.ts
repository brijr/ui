import type { ComponentType } from "react"

import AccountMenu from "./account-menu"
import ApiKeys from "./api-keys"
import Article from "./article"
import Assistant from "./assistant"
import BulkActions from "./bulk-actions"
import Changelog from "./changelog"
import CodeAnswer from "./code-answer"
import Comments from "./comments"
import DeleteProject from "./delete-project"
import Feedback from "./feedback"
import FilterList from "./filter-list"
import InvitePeople from "./invite-people"
import Invoices from "./invoices"
import LandingHero from "./landing-hero"
import NotificationSettings from "./notification-settings"
import OrderSummary from "./order-summary"
import PlanPicker from "./plan-picker"
import Receipt from "./receipt"
import Rewrite from "./rewrite"
import Schedule from "./schedule"
import SetupChecklist from "./setup-checklist"
import ShareLink from "./share-link"
import SignIn from "./sign-in"
import SiteNav from "./site-nav"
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

/** Two columns from 1024px. Each list is one column, top to bottom. */
export type ExampleGroup = { title: string; columns: [Example[], Example[]] }

export const exampleGroups: ExampleGroup[] = [
  {
    title: "Account",
    columns: [
      [
        { name: "sign-in", title: "Sign in", Component: SignIn },
        { name: "account-menu", title: "Account menu", Component: AccountMenu },
      ],
      [
        { name: "verify-code", title: "Verify code", Component: VerifyCode },
        { name: "feedback", title: "Feedback", Component: Feedback },
      ],
    ],
  },
  {
    title: "Team",
    columns: [
      [
        {
          name: "team-members",
          title: "Team members",
          Component: TeamMembers,
        },
        { name: "share-link", title: "Share link", Component: ShareLink },
      ],
      [
        {
          name: "invite-people",
          title: "Invite people",
          Component: InvitePeople,
        },
        { name: "comments", title: "Comments", Component: Comments },
      ],
    ],
  },
  {
    title: "Billing",
    columns: [
      [
        { name: "plan-picker", title: "Plan picker", Component: PlanPicker },
        { name: "order-summary", title: "Order", Component: OrderSummary },
      ],
      [
        { name: "usage", title: "Usage", Component: Usage },
        { name: "invoices", title: "Invoices", Component: Invoices },
        { name: "receipt", title: "Receipt", Component: Receipt },
      ],
    ],
  },
  {
    title: "Work",
    columns: [
      [
        { name: "tasks", title: "Tasks", Component: Tasks },
        { name: "filter-list", title: "Filter a list", Component: FilterList },
        { name: "upload", title: "Upload", Component: UploadFiles },
      ],
      [
        { name: "schedule", title: "Schedule", Component: Schedule },
        { name: "rewrite", title: "Rewrite with AI", Component: Rewrite },
      ],
    ],
  },
  {
    title: "Settings",
    columns: [
      [
        {
          name: "notification-settings",
          title: "Notifications",
          Component: NotificationSettings,
        },
        {
          name: "delete-project",
          title: "Delete project",
          Component: DeleteProject,
        },
        { name: "bulk-actions", title: "Bulk actions", Component: BulkActions },
      ],
      [
        { name: "api-keys", title: "API keys", Component: ApiKeys },
        {
          name: "setup-checklist",
          title: "Setup checklist",
          Component: SetupChecklist,
        },
      ],
    ],
  },
  {
    title: "Website",
    columns: [
      [
        { name: "site-nav", title: "Site header", Component: SiteNav },
        { name: "article", title: "Article", Component: Article },
      ],
      [
        { name: "landing-hero", title: "Landing hero", Component: LandingHero },
        { name: "changelog", title: "Changelog", Component: Changelog },
      ],
    ],
  },
  {
    title: "Chat",
    columns: [
      [{ name: "assistant", title: "Assistant", Component: Assistant }],
      [{ name: "code-answer", title: "Code answer", Component: CodeAnswer }],
    ],
  },
]
