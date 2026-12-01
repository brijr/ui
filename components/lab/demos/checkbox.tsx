import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { Case, Demo } from "../demo"

const checkedStates = [
  { label: "unchecked", value: false },
  { label: "checked", value: true },
  { label: "indeterminate", value: "indeterminate" },
] as const

const toppings = [
  { value: "cheese", label: "Cheese" },
  { value: "mushrooms", label: "Mushrooms" },
  { value: "olives", label: "Olives" },
  { value: "peppers", label: "Peppers" },
]

const notifications = [
  "Comments",
  "Mentions",
  "Assignments",
  "Status changes",
  "Due dates",
  "New members",
  "Weekly summary",
  "Product updates",
]

export default function CheckboxDemo() {
  return (
    <>
      <Demo
        title="States"
        note="Tab through this row to see the focus ring on each state."
      >
        {checkedStates.map(({ label, value }) => (
          <Case key={label} label={label}>
            <Checkbox aria-label={label} defaultChecked={value} />
          </Case>
        ))}
        <Case label="readOnly · checked">
          <Checkbox aria-label="Read only" defaultChecked readOnly />
        </Case>
        <Case label="required">
          <Checkbox aria-label="Required" required />
        </Case>
      </Demo>

      <Demo title="Disabled">
        {checkedStates.map(({ label, value }) => (
          <Case key={label} label={label}>
            <Checkbox
              aria-label={`Disabled ${label}`}
              defaultChecked={value}
              disabled
            />
          </Case>
        ))}
      </Demo>

      <Demo title="aria-invalid">
        {checkedStates.map(({ label, value }) => (
          <Case key={label} label={label}>
            <Checkbox
              aria-label={`Invalid ${label}`}
              defaultChecked={value}
              aria-invalid
            />
          </Case>
        ))}
      </Demo>

      <Demo title="With label" layout="stack">
        <Case label="htmlFor">
          <div className="flex items-center gap-2">
            <Checkbox id="checkbox-demo-terms" />
            <Label htmlFor="checkbox-demo-terms">
              Accept terms and conditions
            </Label>
          </div>
        </Case>
        <Case label="wrapped in Label">
          <Label>
            <Checkbox defaultChecked />
            Email me about product updates
          </Label>
        </Case>
        <Case label="disabled · Label dims">
          <div className="flex items-center gap-2">
            <Checkbox id="checkbox-demo-security" defaultChecked disabled />
            <Label htmlFor="checkbox-demo-security">Security alerts</Label>
          </div>
        </Case>
        <Case label="with description">
          <div className="flex items-start gap-2">
            <Checkbox
              id="checkbox-demo-2fa"
              defaultChecked
              aria-describedby="checkbox-demo-2fa-hint"
            />
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="checkbox-demo-2fa">
                Require two-factor authentication
              </Label>
              <p
                id="checkbox-demo-2fa-hint"
                className="text-sm text-muted-foreground"
              >
                Members must set up an authenticator app before signing in.
              </p>
            </div>
          </div>
        </Case>
        <Case label="aria-invalid · error text">
          <div className="flex items-start gap-2">
            <Checkbox
              id="checkbox-demo-consent"
              aria-invalid
              required
              aria-describedby="checkbox-demo-consent-error"
            />
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="checkbox-demo-consent">
                I agree to the data processing terms
              </Label>
              <p
                id="checkbox-demo-consent-error"
                className="text-xs text-destructive"
              >
                You must agree before continuing.
              </p>
            </div>
          </div>
        </Case>
      </Demo>

      <Demo
        title="Group with parent"
        note="The parent is indeterminate while some toppings are checked. Uncheck or check one to see it change."
      >
        <Case label="parent · indeterminate">
          <div className="flex flex-col gap-3">
            <p id="checkbox-demo-toppings" className="text-sm font-medium">
              Toppings
            </p>
            <CheckboxGroup
              aria-labelledby="checkbox-demo-toppings"
              defaultValue={["cheese", "olives"]}
              allValues={toppings.map((topping) => topping.value)}
            >
              <Label>
                <Checkbox parent />
                Select all
              </Label>
              <div className="flex flex-col gap-3 pl-6">
                {toppings.map((topping) => (
                  <Label key={topping.value}>
                    <Checkbox value={topping.value} />
                    {topping.label}
                  </Label>
                ))}
              </div>
            </CheckboxGroup>
          </div>
        </Case>
        <Case label="group · disabled">
          <div className="flex flex-col gap-3">
            <p
              id="checkbox-demo-toppings-disabled"
              className="text-sm font-medium"
            >
              Toppings
            </p>
            <CheckboxGroup
              aria-labelledby="checkbox-demo-toppings-disabled"
              defaultValue={["cheese"]}
              allValues={toppings.map((topping) => topping.value)}
              disabled
            >
              <div className="flex items-center gap-2">
                <Checkbox id="checkbox-demo-disabled-parent" parent />
                <Label htmlFor="checkbox-demo-disabled-parent">
                  Select all
                </Label>
              </div>
              <div className="flex flex-col gap-3 pl-6">
                {toppings.map((topping) => (
                  <div key={topping.value} className="flex items-center gap-2">
                    <Checkbox
                      id={`checkbox-demo-disabled-${topping.value}`}
                      value={topping.value}
                    />
                    <Label htmlFor={`checkbox-demo-disabled-${topping.value}`}>
                      {topping.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CheckboxGroup>
          </div>
        </Case>
      </Demo>

      <Demo title="Content" layout="stack">
        <Case label="long label · wraps" className="max-w-sm">
          <div className="flex items-start gap-2">
            <Checkbox id="checkbox-demo-long" defaultChecked />
            <Label htmlFor="checkbox-demo-long">
              Send me a summary of every change made to projects I follow,
              including comments, status updates and new attachments
            </Label>
          </div>
        </Case>
        <Case label="many items">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {notifications.map((name, index) => (
              <div key={name} className="flex items-center gap-2">
                <Checkbox
                  id={`checkbox-demo-many-${index}`}
                  defaultChecked={index % 3 === 0}
                />
                <Label htmlFor={`checkbox-demo-many-${index}`}>{name}</Label>
              </div>
            ))}
          </div>
        </Case>
      </Demo>
    </>
  )
}
