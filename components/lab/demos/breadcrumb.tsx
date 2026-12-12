import { Fragment } from "react"
import { HomeIcon, SlashIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import { Case, Demo, Pattern } from "../demo"

export default function BreadcrumbDemo() {
  return (
    <>
      <Demo title="Example" preview="plain">
        <Breadcrumb aria-label="Default">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#breadcrumb">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Demo>
      <Demo title="Separator" layout="stack">
        <Case label="default · ChevronRight">
          <Breadcrumb aria-label="Chevron separator">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Settings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Case>
        <Case label="custom · SlashIcon">
          <Breadcrumb aria-label="Slash separator">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <SlashIcon />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">brijr/ui</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <SlashIcon />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>Settings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Case>
        <Case label="custom · text">
          <Breadcrumb aria-label="Text separator">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink href="#breadcrumb">brijr/ui</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>Settings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Default" layout="stack">
          <Case label="one item · current page only">
            <Breadcrumb aria-label="One item">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Case>
        </Pattern>
        <Pattern title="Collapsed" layout="stack">
          <Case label="BreadcrumbEllipsis">
            <Breadcrumb aria-label="Collapsed">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breadcrumb">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breadcrumb">Components</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Case>
        </Pattern>
        <Pattern title="Links" layout="stack">
          <Case label="render={<a />}">
            <Breadcrumb aria-label="Render prop">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<a href="#breadcrumb" />}>
                    Docs
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink render={<a href="#breadcrumb" />}>
                    Guides
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Theming</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Case>
          <Case label="icon link · aria-label">
            <Breadcrumb aria-label="Icon link">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breadcrumb" aria-label="Home">
                    <HomeIcon className="size-4" />
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breadcrumb">Billing</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Invoices</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Case>
        </Pattern>
        <Pattern title="Content" layout="stack">
          <Case label="long labels · w-72 · wraps" className="w-72">
            <Breadcrumb aria-label="Long labels">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breadcrumb">
                    Customer success
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breadcrumb">
                    Quarterly business reviews
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    Northwind Traders renewal and expansion plan 2027
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Case>
          <Case label="deep · six levels">
            <Breadcrumb aria-label="Deep">
              <BreadcrumbList>
                {[
                  "Workspace",
                  "Engineering",
                  "Platform",
                  "Services",
                  "Auth",
                ].map((crumb) => (
                  <Fragment key={crumb}>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#breadcrumb">
                        {crumb}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </Fragment>
                ))}
                <BreadcrumbItem>
                  <BreadcrumbPage>Runbook</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
