import {
  ArchiveIcon,
  BellIcon,
  LockIcon,
  MailIcon,
  ReplyIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"

import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import { Case, Demo, Pattern } from "../demo"

const sections = [
  {
    value: "general",
    label: "General",
    content: "Language, time zone and the page you start on.",
  },
  {
    value: "security",
    label: "Security",
    content: "Passkeys, signed-in sessions and recovery codes.",
  },
  {
    value: "integrations",
    label: "Integrations",
    content: "Calendar and chat apps that send you reminders.",
  },
]

const many = [
  "Overview",
  "Activity",
  "Deployments",
  "Analytics",
  "Logs",
  "Storage",
  "Environment variables",
  "Settings",
]

function Panels() {
  return sections.map((section) => (
    <TabsContent key={section.value} value={section.value}>
      <p className="text-sm text-muted-foreground">{section.content}</p>
    </TabsContent>
  ))
}

export default function TabsDemo() {
  return (
    <>
      <Demo title="Example" preview="plain">
        <Tabs defaultValue="general" className="w-full max-w-96">
          <TabsList aria-label="Preferences">
            {sections.map((section) => (
              <TabsTrigger key={section.value} value={section.value}>
                {section.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <Panels />
        </Tabs>
      </Demo>
      <Demo title="Icons">
        <Case label="icon + text">
          <Tabs defaultValue="inbox">
            <TabsList aria-label="Mail">
              <TabsTrigger value="inbox">
                <MailIcon />
                Inbox
              </TabsTrigger>
              <TabsTrigger value="replies">
                <ReplyIcon />
                Replies
              </TabsTrigger>
              <TabsTrigger value="archive">
                <ArchiveIcon />
                Archive
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </Case>
        <Case label="icon only · aria-label">
          <Tabs defaultValue="account">
            <TabsList aria-label="Settings sections">
              <TabsTrigger value="account" aria-label="Account">
                <UserIcon />
              </TabsTrigger>
              <TabsTrigger value="notifications" aria-label="Notifications">
                <BellIcon />
              </TabsTrigger>
              <TabsTrigger value="security" aria-label="Security">
                <LockIcon />
              </TabsTrigger>
              <TabsTrigger value="settings" aria-label="Settings">
                <SettingsIcon />
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Selection"
          note="Click a tab to watch the indicator slide to it."
        >
          {/* Always pass defaultValue: without it the server omits the first panel and hydration fails. */}

          <Case label='defaultValue="integrations"'>
            <Tabs defaultValue="integrations">
              <TabsList aria-label="Preferences">
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Panels />
            </Tabs>
          </Case>
          <Case label="two tabs">
            <Tabs defaultValue="monthly">
              <TabsList aria-label="Billing period">
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                <TabsTrigger value="yearly">Yearly</TabsTrigger>
              </TabsList>
            </Tabs>
          </Case>
          <Case label="one tab">
            <Tabs defaultValue="files">
              <TabsList aria-label="Files">
                <TabsTrigger value="files">Files</TabsTrigger>
              </TabsList>
            </Tabs>
          </Case>
        </Pattern>
        <Pattern
          title="Disabled"
          note="A disabled tab stays focusable but cannot be selected."
        >
          <Case label="disabled tab">
            <Tabs defaultValue="general">
              <TabsList aria-label="Preferences">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="security" disabled>
                  Security
                </TabsTrigger>
                <TabsTrigger value="integrations">Integrations</TabsTrigger>
              </TabsList>
              <Panels />
            </Tabs>
          </Case>
          <Case label="every tab disabled">
            <Tabs value="general">
              <TabsList aria-label="Preferences">
                {sections.map((section) => (
                  <TabsTrigger
                    key={section.value}
                    value={section.value}
                    disabled
                  >
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Panels />
            </Tabs>
          </Case>
        </Pattern>
        <Pattern
          title="Orientation"
          note='orientation="vertical" switches the arrow keys to Up and Down. The list becomes a column and the root lays it out beside the panels, with no extra classes.'
        >
          <Case label="horizontal">
            <Tabs defaultValue="security">
              <TabsList aria-label="Preferences">
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Panels />
            </Tabs>
          </Case>
          <Case label="vertical">
            <Tabs
              defaultValue="security"
              orientation="vertical"
              className="w-full max-w-96"
            >
              <TabsList aria-label="Preferences">
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Panels />
            </Tabs>
          </Case>
          <Case label="vertical · icons">
            <Tabs
              defaultValue="replies"
              orientation="vertical"
              className="w-full max-w-96"
            >
              <TabsList aria-label="Mail">
                <TabsTrigger value="inbox">
                  <MailIcon />
                  Inbox
                </TabsTrigger>
                <TabsTrigger value="replies">
                  <ReplyIcon />
                  Replies
                </TabsTrigger>
                <TabsTrigger value="archive" disabled>
                  <ArchiveIcon />
                  Archive
                </TabsTrigger>
              </TabsList>
              <TabsContent value="inbox">
                <p className="text-sm text-muted-foreground">3 new messages.</p>
              </TabsContent>
              <TabsContent value="replies">
                <p className="text-sm text-muted-foreground">
                  Wren Takahashi replied to your message about the launch.
                </p>
              </TabsContent>
            </Tabs>
          </Case>
        </Pattern>
        <Pattern
          title="Indicator"
          note="TabsList renders the sliding marker through its indicator prop. Pass your own TabsIndicator, or null to leave it out."
        >
          <Case label="default">
            <Tabs defaultValue="security">
              <TabsList aria-label="Preferences">
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </Case>
          <Case label='indicator={<TabsIndicator className="top-auto bottom-0.5 h-0.5" />}'>
            <Tabs defaultValue="security">
              <TabsList
                aria-label="Preferences"
                indicator={
                  <TabsIndicator className="top-auto bottom-0.5 h-0.5" />
                }
              >
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </Case>
          <Case label="indicator={null}">
            <Tabs defaultValue="security">
              <TabsList aria-label="Preferences" indicator={null}>
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </Case>
        </Pattern>
        <Pattern title="Width" layout="stack">
          <Case
            label="TabsList w-full · tabs share the width"
            className="w-full max-w-md"
          >
            <Tabs defaultValue="security" className="w-full">
              <TabsList aria-label="Preferences" className="w-full">
                {sections.map((section) => (
                  <TabsTrigger key={section.value} value={section.value}>
                    {section.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Panels />
            </Tabs>
          </Case>
          <Case
            label="many tabs · w-80 parent with overflow-x-auto"
            className="w-80 max-w-full"
          >
            <div className="w-full overflow-x-auto">
              <Tabs defaultValue="Environment variables">
                <TabsList aria-label="Project">
                  {many.map((tab) => (
                    <TabsTrigger key={tab} value={tab}>
                      {tab}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Content"
          layout="stack"
          note="Switch between Terms and Privacy. The list stays put as the panel changes height."
        >
          <Case label="long panel" className="w-full max-w-md">
            <Tabs defaultValue="terms" className="w-full">
              <TabsList aria-label="Legal">
                <TabsTrigger value="terms">Terms</TabsTrigger>
                <TabsTrigger value="privacy">Privacy</TabsTrigger>
              </TabsList>
              <TabsContent value="terms">
                <div className="flex flex-col gap-2 text-sm">
                  <p>
                    These terms apply to every workspace on the Team and
                    Enterprise plans. By creating a workspace you agree to them
                    on behalf of your organization.
                  </p>
                  <p>
                    We may update these terms with 30 days notice. Changes that
                    reduce your rights only apply once you accept them, or at
                    your next renewal.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="privacy">
                <p className="text-sm">We never sell your data.</p>
              </TabsContent>
            </Tabs>
          </Case>
        </Pattern>
        <Pattern
          title="Long labels"
          note="A horizontal list scrolls. A vertical tab's label wraps, so a narrow list keeps its panel in view."
        >
          <Case label="horizontal · narrow" className="w-64">
            <Tabs defaultValue="notifications">
              <TabsList>
                <TabsTrigger value="overview">Übersicht</TabsTrigger>
                <TabsTrigger value="notifications">
                  Benachrichtigungen
                </TabsTrigger>
                <TabsTrigger value="privacy">Datenschutz</TabsTrigger>
              </TabsList>
            </Tabs>
          </Case>
          <Case label="vertical · list w-32" className="w-72">
            <Tabs defaultValue="privacy" orientation="vertical">
              <TabsList className="w-32">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="privacy">Privacy and security</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">Overview</TabsContent>
              <TabsContent value="privacy">
                Benachrichtigungseinstellungen
              </TabsContent>
              <TabsContent value="billing">Billing</TabsContent>
            </Tabs>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
