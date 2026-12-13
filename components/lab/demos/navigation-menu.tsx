"use client"

import * as React from "react"

import {
  ArrowRightIcon,
  BarChart3Icon,
  BookOpenIcon,
  CodeIcon,
  LifeBuoyIcon,
  WorkflowIcon,
} from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

import { Case, Demo, Pattern } from "../demo"
import { Pinned } from "../pin"

const products = [
  {
    title: "Analytics",
    description: "See how people find and use your product.",
    Icon: BarChart3Icon,
  },
  {
    title: "Automation",
    description: "Run workflows when events happen.",
    Icon: WorkflowIcon,
  },
  {
    title: "API",
    description: "Build on the same endpoints we use.",
    Icon: CodeIcon,
  },
  {
    title: "Support",
    description: "Answer customers from one inbox.",
    Icon: LifeBuoyIcon,
  },
]

const guides = Array.from({ length: 24 }, (_, i) => `Guide ${i + 1}`)

const sides = ["bottom", "top"] as const
const aligns = ["start", "center", "end"] as const

/** The NavigationMenu root takes `value`, not `open`, so pin by item value. */
function pinValue(pin: { open?: true }, value: string) {
  return pin.open ? { value } : {}
}

function href(slug: string) {
  return `#navigation-menu-demo-${slug}`
}

/** Links need a NavigationMenu root, so each specimen gets a minimal one. */
function LinkHost({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <NavigationMenu aria-label={label} viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem>{children}</NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ProductsPanel() {
  return (
    <ul className="grid w-md max-w-full grid-cols-2 gap-1">
      {products.map(({ title, description, Icon }) => (
        <li key={title}>
          <NavigationMenuLink
            href={href(title.toLowerCase())}
            current={title === "Analytics"}
          >
            <NavigationMenuLinkIcon>
              <Icon />
            </NavigationMenuLinkIcon>
            <span>{title}</span>
            <span className="text-muted-foreground">{description}</span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

function ResourcesPanel() {
  return (
    <ul className="grid w-56 max-w-full gap-1">
      <li>
        <NavigationMenuLink href={href("docs")}>
          Documentation
        </NavigationMenuLink>
      </li>
      <li>
        <NavigationMenuLink href={href("changelog")} current>
          Changelog
        </NavigationMenuLink>
      </li>
      <li>
        <NavigationMenuLink href={href("blog")}>Blog</NavigationMenuLink>
      </li>
      <li>
        <NavigationMenuLink
          href={href("all")}
          className="flex-row items-center"
        >
          All resources
          <NavigationMenuLinkIcon mirror>
            <ArrowRightIcon />
          </NavigationMenuLinkIcon>
        </NavigationMenuLink>
      </li>
    </ul>
  )
}

function SiteMenu({
  label,
  viewport,
  value,
}: {
  label: string
  viewport: boolean | React.ReactElement | null
  value?: { value?: string }
}) {
  return (
    <NavigationMenu aria-label={label} viewport={viewport} {...value}>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ProductsPanel />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ResourcesPanel />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="pricing">
          <NavigationMenuLink
            href={href("pricing")}
            render={<a className={navigationMenuTriggerStyle()} />}
          >
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export default function NavigationMenuDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="in-data-room:pb-60">
          <Pinned>
            {(pin) => (
              <SiteMenu
                label="Main"
                viewport
                value={pinValue(pin, "products")}
              />
            )}
          </Pinned>
        </div>
      </Demo>
      <Demo title="States">
        <Case label="trigger disabled">
          <NavigationMenu aria-label="Disabled trigger">
            <NavigationMenuList>
              <NavigationMenuItem value="products">
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ResourcesPanel />
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value="enterprise">
                <NavigationMenuTrigger disabled>
                  Enterprise
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ResourcesPanel />
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </Case>
        <Case label="openOnHover false">
          <NavigationMenu aria-label="Click only" openOnHover={false}>
            <NavigationMenuList>
              <NavigationMenuItem value="resources">
                <NavigationMenuTrigger>Click me</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ResourcesPanel />
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </Case>
        <Case label="vertical · flex-col list" className="sm:me-64">
          <NavigationMenu aria-label="Vertical" orientation="vertical">
            <NavigationMenuList className="flex-col items-stretch">
              <NavigationMenuItem value="products">
                <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ResourcesPanel />
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value="resources">
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ResourcesPanel />
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="With viewport"
          layout="stack"
          note="One popup resizes as you move between triggers. Pin open holds the panels open. Check short and descriptive links at touch size."
        >
          <Case label="viewport · Resources open">
            <div className="in-data-room:pb-48">
              <Pinned>
                {(pin) => (
                  <SiteMenu
                    label="Main, resources"
                    viewport
                    value={pinValue(pin, "resources")}
                  />
                )}
              </Pinned>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Viewport slot"
          layout="stack"
          note="viewport also takes the element to render, so the shared popup can carry its own placement props. null works like false."
        >
          <Case label="viewport={<NavigationMenuViewport sideOffset={20} />} · Products open">
            <div className="in-data-room:pb-64">
              <Pinned>
                {(pin) => (
                  <SiteMenu
                    label="Main, own viewport"
                    viewport={<NavigationMenuViewport sideOffset={20} />}
                    value={pinValue(pin, "products")}
                  />
                )}
              </Pinned>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Without viewport"
          layout="stack"
          note="viewport={false}: each panel is its own popup, placed against its trigger."
        >
          <Case label="viewport false · Products open">
            <div className="in-data-room:pb-60">
              <Pinned>
                {(pin) => (
                  <SiteMenu
                    label="Main, no viewport"
                    viewport={false}
                    value={pinValue(pin, "products")}
                  />
                )}
              </Pinned>
            </div>
          </Case>
        </Pattern>
        <Pattern
          title="Side and align"
          layout="stack"
          note="Without a viewport, NavigationMenuContent takes side and align."
        >
          {sides.flatMap((side) =>
            aligns.map((align) => (
              <Case
                key={`${side}-${align}`}
                label={`${side} · ${align}`}
                className={
                  side === "top"
                    ? "in-data-room:mt-48 in-data-room:ml-40"
                    : "in-data-room:ml-40"
                }
              >
                <div className={side === "bottom" ? "in-data-room:pb-48" : ""}>
                  <Pinned>
                    {(pin) => (
                      <NavigationMenu
                        aria-label={`${side} ${align}`}
                        viewport={false}
                        {...pinValue(pin, "resources")}
                      >
                        <NavigationMenuList>
                          <NavigationMenuItem value="resources">
                            <NavigationMenuTrigger>
                              Resources
                            </NavigationMenuTrigger>
                            <NavigationMenuContent side={side} align={align}>
                              <ResourcesPanel />
                            </NavigationMenuContent>
                          </NavigationMenuItem>
                        </NavigationMenuList>
                      </NavigationMenu>
                    )}
                  </Pinned>
                </div>
              </Case>
            ))
          )}
        </Pattern>
        <Pattern title="Links">
          <Case label="title only">
            <LinkHost label="title only">
              <NavigationMenuLink href={href("plain")}>
                Documentation
              </NavigationMenuLink>
            </LinkHost>
          </Case>
          <Case label="current">
            <LinkHost label="current">
              <NavigationMenuLink href={href("current")} current>
                Changelog
              </NavigationMenuLink>
            </LinkHost>
          </Case>
          <Case label="title · description">
            <LinkHost label="title · description">
              <NavigationMenuLink href={href("described")} className="w-56">
                <span>Analytics</span>
                <span className="text-muted-foreground">
                  See how people find and use your product.
                </span>
              </NavigationMenuLink>
            </LinkHost>
          </Case>
          <Case label="icon · stacked">
            <LinkHost label="icon · stacked">
              <NavigationMenuLink href={href("icon")} className="w-56">
                <NavigationMenuLinkIcon>
                  <BookOpenIcon />
                </NavigationMenuLinkIcon>
                <span>Guides</span>
              </NavigationMenuLink>
            </LinkHost>
          </Case>
          <Case label="icon · flex-row">
            <LinkHost label="icon · flex-row">
              <NavigationMenuLink
                href={href("icon-row")}
                className="flex-row items-center"
              >
                <NavigationMenuLinkIcon>
                  <BookOpenIcon />
                </NavigationMenuLinkIcon>
                Guides
              </NavigationMenuLink>
            </LinkHost>
          </Case>
          <Case label="icon end · mirror">
            <LinkHost label="icon end · mirror">
              <NavigationMenuLink
                href={href("icon-end")}
                className="flex-row items-center"
              >
                All resources
                <NavigationMenuLinkIcon mirror>
                  <ArrowRightIcon />
                </NavigationMenuLinkIcon>
              </NavigationMenuLink>
            </LinkHost>
          </Case>
        </Pattern>
        <Pattern title="Content">
          <Case label="long panel">
            <NavigationMenu aria-label="Guides">
              <NavigationMenuList>
                <NavigationMenuItem value="guides">
                  <NavigationMenuTrigger>
                    Veröffentlichungsrichtlinien
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-56 max-w-full gap-1">
                      {guides.map((guide) => (
                        <li key={guide}>
                          <NavigationMenuLink
                            href={href(guide.toLowerCase().replace(" ", "-"))}
                          >
                            {guide}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Case>
          <Case label="one link">
            <NavigationMenu aria-label="Company">
              <NavigationMenuList>
                <NavigationMenuItem value="company">
                  <NavigationMenuTrigger>Company</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <NavigationMenuLink href={href("about")}>
                      About
                    </NavigationMenuLink>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Case>
          <Case label="many items">
            <NavigationMenu aria-label="Many items">
              <NavigationMenuList>
                {["Products", "Solutions", "Resources", "Company"].map(
                  (label) => (
                    <NavigationMenuItem key={label} value={label.toLowerCase()}>
                      <NavigationMenuTrigger>{label}</NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <NavigationMenuLink href={href(label.toLowerCase())}>
                          {label} overview
                        </NavigationMenuLink>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
