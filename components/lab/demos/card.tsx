import { MoreHorizontalIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Case, Demo, Pattern } from "../demo"
import { art } from "../example-image"

const sizes = ["default", "sm"] as const

const plans = [
  { name: "Hobby", price: "$0", note: "For personal projects." },
  { name: "Pro", price: "$20", note: "For small teams shipping weekly." },
  {
    name: "Enterprise",
    price: "Custom",
    note: "SSO, audit logs, a dedicated support channel and custom contracts.",
  },
]

export default function CardDemo() {
  return (
    <>
      <Demo title="Example" preview="plain">
        <div className="w-72">
          <Card className="w-full">
            {/* eslint-disable-next-line @next/next/no-img-element -- Card styles a leading <img> */}
            <img
              src={art.dusk.src}
              alt={art.dusk.alt}
              className="aspect-video w-full object-cover"
            />
            <CardHeader>
              <CardTitle>Dusk</CardTitle>
              <CardDescription>Coastal studies, print 01 of 12</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Demo>
      <Demo title="Sizes">
        {sizes.map((size) => (
          <Case key={size} label={size} className="w-80 self-end">
            <Card size={size} className="w-full">
              <CardHeader>
                <CardTitle>Storage</CardTitle>
                <CardDescription>12.4 GB of 50 GB used.</CardDescription>
                <CardAction>
                  <Button variant="ghost" size="icon-sm" aria-label="More">
                    <MoreHorizontalIcon />
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p>Upgrade to keep uploading files after you hit the limit.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="outline">
                  Manage
                </Button>
              </CardFooter>
            </Card>
          </Case>
        ))}
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Parts">
          <Case label="header only" className="w-72">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Choose what you hear about.</CardDescription>
              </CardHeader>
            </Card>
          </Case>
          <Case
            label="render · article, header, h3, p, footer"
            className="w-72"
          >
            <Card className="w-full" render={<article />}>
              <CardHeader render={<header />}>
                <CardTitle render={<h3 />}>Release notes</CardTitle>
                <CardDescription render={<p />}>
                  Each part renders the element you pass.
                </CardDescription>
              </CardHeader>
              <CardFooter render={<footer />}>
                <Button size="sm" variant="outline">
                  Read
                </Button>
              </CardFooter>
            </Card>
          </Case>
          <Case label="title only" className="w-72">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
            </Card>
          </Case>
          <Case label="title + action" className="w-72">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Team members</CardTitle>
                <CardAction>
                  <Button size="sm" variant="outline">
                    Invite
                  </Button>
                </CardAction>
              </CardHeader>
            </Card>
          </Case>
          <Case label="action · badge" className="w-72">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>API usage</CardTitle>
                <CardDescription>Resets on the 1st.</CardDescription>
                <CardAction>
                  <Badge variant="secondary">Beta</Badge>
                </CardAction>
              </CardHeader>
            </Card>
          </Case>
          <Case label="content only" className="w-72">
            <Card className="w-full">
              <CardContent>
                <p>A card with only content and no header or footer.</p>
              </CardContent>
            </Card>
          </Case>
          <Case label="content + footer" className="w-72">
            <Card className="w-full">
              <CardContent>
                <p>Your trial ends in 3 days.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm">Upgrade</Button>
              </CardFooter>
            </Card>
          </Case>
          <Case label="header + content" className="w-72">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Activity</CardTitle>
                <CardDescription>Last 7 days.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>No activity yet.</p>
              </CardContent>
            </Card>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="long title + description" className="w-80">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>
                  Quarterly infrastructure spend across every production region
                </CardTitle>
                <CardDescription>
                  Includes compute, storage, bandwidth and managed database
                  charges, before credits and discounts are applied to the
                  invoice.
                </CardDescription>
                <CardAction>
                  <Button variant="ghost" size="icon-sm" aria-label="More">
                    <MoreHorizontalIcon />
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-2xl tabular-nums">$48,210.00</p>
              </CardContent>
            </Card>
          </Case>
          <Case label="unbreakable string" className="w-64">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Webhook</CardTitle>
                <CardDescription>
                  https://hooks.example.com/v1/endpoints/c0ffee1234567890abcdef
                </CardDescription>
              </CardHeader>
              <CardContent>
                Signed with whsec_c0ffee1234567890abcdef1234567890abcdef
              </CardContent>
            </Card>
          </Case>
        </Pattern>
        <Pattern title="Form" layout="stack">
          <Case label="form · footer buttons" className="w-full max-w-sm">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Create project</CardTitle>
                <CardDescription>
                  Everyone in the workspace can see it.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form id="card-demo-form" className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="card-demo-name">Name</Label>
                    <Input id="card-demo-name" placeholder="my-app" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="card-demo-repo">Repository</Label>
                    <Input
                      id="card-demo-repo"
                      defaultValue="github.com/acme/my-app"
                    />
                  </div>
                </form>
              </CardContent>
              <CardFooter className="justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button type="submit" form="card-demo-form">
                  Deploy
                </Button>
              </CardFooter>
            </Card>
          </Case>
          <Case label="sm · sign in" className="w-full max-w-xs">
            <Card size="sm" className="w-full">
              <CardHeader>
                <CardTitle>Sign in</CardTitle>
                <CardDescription>Use your work email.</CardDescription>
                <CardAction>
                  <Button variant="link" size="sm">
                    Sign up
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="card-demo-email">Email</Label>
                  <Input
                    id="card-demo-email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2">
                <Button className="w-full">Continue</Button>
                <Button variant="outline" className="w-full">
                  Continue with SSO
                </Button>
              </CardFooter>
            </Card>
          </Case>
        </Pattern>
        <Pattern
          title="Grid"
          note="Cards in a grid stretch to the tallest one in the row."
          layout="stack"
        >
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.name}>
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.note}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-2xl">{plan.price}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    size="sm"
                    variant={plan.name === "Pro" ? "default" : "outline"}
                    className="w-full"
                  >
                    Choose {plan.name}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Pattern>
      </Demo>
    </>
  )
}
