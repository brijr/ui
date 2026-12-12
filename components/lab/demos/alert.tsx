import {
  AlertCircleIcon,
  CheckCircle2Icon,
  InfoIcon,
  TerminalIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

import { Case, Demo, Pattern } from "../demo"

const variants = [
  "default",
  "destructive",
  "success",
  "warning",
  "info",
] as const

export default function AlertDemo() {
  return (
    <>
      <Demo title="Example" preview="plain">
        <div className="w-full max-w-lg">
          <Alert variant="success">
            <CheckCircle2Icon />
            <AlertTitle>Domain verified</AlertTitle>
            <AlertDescription>
              Email from acme.com now sends without a warning.
            </AlertDescription>
          </Alert>
        </div>
      </Demo>
      <Demo title="Variants" layout="compare">
        {variants.map((variant) => (
          <Case key={variant} label={variant} className="w-full max-w-lg">
            <Alert variant={variant}>
              <AlertTitle>Your session expires in 5 minutes</AlertTitle>
              <AlertDescription>
                Save your work to avoid losing changes.
              </AlertDescription>
            </Alert>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="With icon"
          note="The icon sits beside the first line, even when the title wraps."
          layout="stack"
        >
          <Case label="default · icon" className="w-full max-w-lg">
            <Alert>
              <InfoIcon />
              <AlertTitle>A new version is available</AlertTitle>
              <AlertDescription>
                Reload the page to get the latest changes.
              </AlertDescription>
            </Alert>
          </Case>
          <Case label="destructive · icon" className="w-full max-w-lg">
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertTitle>Payment failed</AlertTitle>
              <AlertDescription>
                Your card was declined. Update your billing details and try
                again.
              </AlertDescription>
            </Alert>
          </Case>

          <Case label="warning · icon" className="w-full max-w-lg">
            <Alert variant="warning">
              <TriangleAlertIcon />
              <AlertTitle>Storage is almost full</AlertTitle>
              <AlertDescription>
                Uploads stop when you reach 10 GB. You have used 9.4 GB.
              </AlertDescription>
            </Alert>
          </Case>
          <Case label="info · icon" className="w-full max-w-lg">
            <Alert variant="info">
              <InfoIcon />
              <AlertTitle>Read-only until Monday</AlertTitle>
              <AlertDescription>
                We are moving your workspace to a new region.
              </AlertDescription>
            </Alert>
          </Case>
          <Case label="icon · title only" className="w-full max-w-lg">
            <Alert>
              <CheckCircle2Icon />
              <AlertTitle>Changes saved</AlertTitle>
            </Alert>
          </Case>
          <Case label="icon · description only" className="w-full max-w-lg">
            <Alert>
              <TerminalIcon />
              <AlertDescription>
                Run the migration before deploying this release.
              </AlertDescription>
            </Alert>
          </Case>
        </Pattern>
        <Pattern title="Parts" layout="stack">
          <Case label="AlertTitle only" className="w-full max-w-lg">
            <Alert>
              <AlertTitle>Changes saved</AlertTitle>
            </Alert>
          </Case>
          <Case label="render · section, h3, p" className="w-full max-w-lg">
            <Alert render={<section aria-label="Scheduled maintenance" />}>
              <AlertTitle render={<h3 />}>Scheduled maintenance</AlertTitle>
              <AlertDescription render={<p />}>
                Each part renders the element you pass.
              </AlertDescription>
            </Alert>
          </Case>
          <Case label="AlertDescription only" className="w-full max-w-lg">
            <Alert>
              <AlertDescription>
                Two members have not accepted their invitation yet.
              </AlertDescription>
            </Alert>
          </Case>
          <Case
            label="description · paragraphs + list"
            className="w-full max-w-lg"
          >
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertTitle>Unable to process your payment</AlertTitle>
              <AlertDescription>
                <p>Check the following and try again:</p>
                <ul className="list-inside list-disc text-sm">
                  <li>The card number and expiry date are correct</li>
                  <li>The billing address matches your bank</li>
                  <li>The card has enough funds</li>
                </ul>
              </AlertDescription>
            </Alert>
          </Case>
          <Case label="description · with buttons" className="w-full max-w-lg">
            <Alert>
              <InfoIcon />
              <AlertTitle>Invite your team</AlertTitle>
              <AlertDescription>
                <p>Projects work best with at least two members.</p>
                <div className="mt-2 flex gap-2">
                  <Button size="sm">Invite</Button>
                  <Button size="sm" variant="outline">
                    Dismiss
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          </Case>
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="long title" className="w-full max-w-lg">
            <Alert>
              <InfoIcon />
              <AlertTitle>
                Scheduled maintenance will take the dashboard, the API and every
                connected integration offline this Saturday night
              </AlertTitle>
              <AlertDescription>Downtime starts at 22:00 UTC.</AlertDescription>
            </Alert>
          </Case>
          <Case label="long description" className="w-full max-w-lg">
            <Alert>
              <InfoIcon />
              <AlertTitle>Scheduled maintenance</AlertTitle>
              <AlertDescription>
                Downtime starts at 22:00 UTC on Saturday and lasts about two
                hours. During that window the dashboard is read-only, webhooks
                are queued and delivered afterwards, and API requests return 503
                with a Retry-After header. No data is lost.
              </AlertDescription>
            </Alert>
          </Case>
          <Case label="narrow · w-64" className="w-64">
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertTitle>Upload failed</AlertTitle>
              <AlertDescription>
                The file is larger than the 10 MB limit.
              </AlertDescription>
            </Alert>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
