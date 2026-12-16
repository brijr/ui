import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { Case, Demo, Pattern } from "../demo"

const faq = [
  {
    value: "shipping",
    label: "What are your shipping options?",
    content:
      "Standard (5 to 7 days), express (2 to 3 days) and overnight. Every order ships with tracking.",
  },
  {
    value: "returns",
    label: "What is your return policy?",
    content: "Return any unused item in its original packaging within 30 days.",
  },
  {
    value: "support",
    label: "How can I reach support?",
    content:
      "Email, chat or phone. We answer within 24 hours on business days.",
  },
]

const regions = [
  "Frankfurt",
  "London",
  "Mumbai",
  "Oregon",
  "São Paulo",
  "Singapore",
  "Sydney",
  "Virginia",
]

function Items({ disabled }: { disabled?: string }) {
  return faq.map((item) => (
    <AccordionItem
      key={item.value}
      value={item.value}
      disabled={item.value === disabled}
    >
      <AccordionTrigger>{item.label}</AccordionTrigger>
      <AccordionContent>{item.content}</AccordionContent>
    </AccordionItem>
  ))
}

export default function AccordionDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="w-80">
          <Accordion defaultValue={["shipping"]}>
            <Items />
          </Accordion>
        </div>
      </Demo>
      <Demo
        title="Open state"
        note="Single mode: opening one item closes the other."
      >
        <Case label="all closed" className="w-80">
          <Accordion>
            <Items />
          </Accordion>
        </Case>

        <Case label="collapsible={false}" className="w-80">
          <Accordion defaultValue={["returns"]} collapsible={false}>
            <Items />
          </Accordion>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Multiple">
          <Case label="multiple · two open" className="w-80">
            <Accordion multiple defaultValue={["shipping", "support"]}>
              <Items />
            </Accordion>
          </Case>
          <Case label="multiple · all open" className="w-80">
            <Accordion
              multiple
              defaultValue={["shipping", "returns", "support"]}
            >
              <Items />
            </Accordion>
          </Case>
        </Pattern>
        <Pattern
          title="Disabled"
          note="Disabled triggers stay focusable but do not open or close."
        >
          <Case label="AccordionItem disabled" className="w-80">
            <Accordion defaultValue={["shipping"]}>
              <Items disabled="returns" />
            </Accordion>
          </Case>
          <Case label="Accordion disabled" className="w-80">
            <Accordion disabled defaultValue={["shipping"]}>
              <Items />
            </Accordion>
          </Case>
          <Case label="disabled item · open" className="w-80">
            <Accordion defaultValue={["returns"]}>
              <Items disabled="returns" />
            </Accordion>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="unbreakable string in panel" className="w-64">
            <Accordion defaultValue={["url"]}>
              <AccordionItem value="url">
                <AccordionTrigger>Where do webhooks go?</AccordionTrigger>
                <AccordionContent>
                  https://hooks.example.com/v1/endpoints/c0ffee1234567890abcdef
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
          <Case label="one item" className="w-80">
            <Accordion>
              <AccordionItem value="only">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent>
                  Yes. Each heading is a button that controls its panel.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
          <Case label="wrapped title · first-line chevron" className="w-80">
            <Accordion defaultValue={["long"]}>
              <AccordionItem value="long">
                <AccordionTrigger>
                  Can I move my subscription to a different workspace without
                  losing the billing history attached to it?
                </AccordionTrigger>
                <AccordionContent>
                  Yes. Billing history moves with the subscription.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="short">
                <AccordionTrigger>Short title</AccordionTrigger>
                <AccordionContent>Short content.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
          <Case label="long panel" className="w-80">
            <Accordion defaultValue={["policy"]}>
              <AccordionItem value="policy">
                <AccordionTrigger>Data retention</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2">
                    <p>
                      We keep project data for as long as your workspace is
                      active. When you delete a project, it moves to the trash
                      and stays there for 30 days before it is removed for good.
                    </p>
                    <p>
                      Backups are kept for a further 14 days and then
                      overwritten. Audit logs are kept for one year on the Team
                      plan and for seven years on Enterprise.
                    </p>
                    <p>
                      You can export everything at any time from Settings, then
                      Data, then Export. Exports include files, comments and
                      version history.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="other">
                <AccordionTrigger>Data residency</AccordionTrigger>
                <AccordionContent>EU and US regions.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
        </Pattern>
        <Pattern
          title="Content className"
          note="AccordionContent’s className lands on the padded element inside the panel, not on the panel that animates its height, so layout classes arrange the content."
        >
          <Case label='AccordionContent className="columns-2"' className="w-80">
            <Accordion defaultValue={["regions"]}>
              <AccordionItem value="regions">
                <AccordionTrigger>Regions</AccordionTrigger>
                <AccordionContent className="columns-2">
                  {regions.map((region) => (
                    <p key={region}>{region}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
        </Pattern>
        <Pattern
          title="Heading level"
          note="AccordionTrigger wraps its button in an h3. Pass header to use the level that fits the page."
        >
          <Case label="header={<h2 />}" className="w-80">
            <Accordion defaultValue={["plans"]}>
              <AccordionItem value="plans">
                <AccordionTrigger header={<h2 />}>Plans</AccordionTrigger>
                <AccordionContent>Free, Team and Enterprise.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="seats">
                <AccordionTrigger header={<h2 />}>Seats</AccordionTrigger>
                <AccordionContent>
                  Add or remove seats at any time.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
        </Pattern>
        <Pattern
          title="Nested"
          layout="stack"
          note="The inner accordion uses header={<h4 />} so its headings sit one level under the outer h3."
        >
          <Case
            label="accordion inside a panel · header={<h4 />}"
            className="w-full max-w-md"
          >
            <Accordion defaultValue={["account"]}>
              <AccordionItem value="account">
                <AccordionTrigger>Account</AccordionTrigger>
                <AccordionContent>
                  <div className="ps-4">
                    <Accordion defaultValue={["profile"]}>
                      <AccordionItem value="profile">
                        <AccordionTrigger header={<h4 />}>
                          Profile
                        </AccordionTrigger>
                        <AccordionContent>
                          Name, photo and the email people see.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="security">
                        <AccordionTrigger header={<h4 />}>
                          Security
                        </AccordionTrigger>
                        <AccordionContent>
                          Passkeys, sessions and recovery codes.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="billing">
                <AccordionTrigger>Billing</AccordionTrigger>
                <AccordionContent>
                  Plan, invoices and tax details.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
