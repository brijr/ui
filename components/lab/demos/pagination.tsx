"use client"

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

import { Case, Demo, Pattern } from "../demo"

function Pages({
  label,
  pageCount,
  defaultPage,
  siblings,
  boundaries,
  steps = true,
  ends = false,
  links = false,
}: {
  label: string
  pageCount: number
  defaultPage?: number
  siblings?: number
  boundaries?: number
  steps?: boolean
  ends?: boolean
  links?: boolean
}) {
  return (
    <Pagination
      aria-label={label}
      className="justify-start"
      pageCount={pageCount}
      defaultPage={defaultPage}
      siblings={siblings}
      boundaries={boundaries}
      getHref={links ? (page) => `#pagination-demo-page-${page}` : undefined}
    >
      <PaginationContent>
        {({ items }) => (
          <>
            {ends ? (
              <PaginationItem>
                <PaginationFirst />
              </PaginationItem>
            ) : null}
            {steps ? (
              <PaginationItem>
                <PaginationPrevious />
              </PaginationItem>
            ) : null}
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? (
                  <PaginationLink page={item} />
                ) : (
                  <PaginationEllipsis />
                )}
              </PaginationItem>
            ))}
            {steps ? (
              <PaginationItem>
                <PaginationNext />
              </PaginationItem>
            ) : null}
            {ends ? (
              <PaginationItem>
                <PaginationLast />
              </PaginationItem>
            ) : null}
          </>
        )}
      </PaginationContent>
    </Pagination>
  )
}

export default function PaginationDemo() {
  return (
    <>
      <Demo title="Example" preview="wide">
        <Pagination aria-label="Default content" pageCount={10}>
          <PaginationContent />
        </Pagination>
      </Demo>
      <Demo
        title="Page count"
        layout="stack"
        note="Choose a page to shift the range. On touch screens each step and page has its own 44px target."
      >
        <Case label="pageCount={5}">
          <Pages label="Five pages" pageCount={5} defaultPage={2} />
        </Case>
        <Case label="pageCount={20} · defaultPage={10}">
          <Pages label="Twenty pages" pageCount={20} defaultPage={10} />
        </Case>
        <Case label="pageCount={1}">
          <Pages label="One page" pageCount={1} />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Default content"
          layout="stack"
          note="PaginationContent adds Previous, numbered links, gaps and Next. Below sm it leaves out the pages beside the current one, so the row fits a phone. Pass children to choose the order."
        >
          <Case label="<PaginationContent /> · getHref · defaultPage={5}">
            <Pagination
              aria-label="Default content, links"
              className="justify-start"
              pageCount={10}
              defaultPage={5}
              getHref={(page) => `#pagination-demo-default-${page}`}
            >
              <PaginationContent />
            </Pagination>
          </Case>
        </Pattern>
        <Pattern
          title="Ends"
          layout="stack"
          note="At an end, Previous and First (or Next and Last) are disabled but stay focusable."
        >
          <Case label="first page active">
            <Pages label="First page" pageCount={20} defaultPage={1} ends />
          </Case>
          <Case label="last page active">
            <Pages label="Last page" pageCount={20} defaultPage={20} ends />
          </Case>
          <Case label="PaginationFirst · PaginationLast · middle">
            <Pages label="Middle page" pageCount={20} defaultPage={8} ends />
          </Case>
        </Pattern>
        <Pattern title="Range" layout="stack">
          <Case label="siblings={2}">
            <Pages
              label="Two siblings"
              pageCount={50}
              defaultPage={25}
              siblings={2}
            />
          </Case>
          <Case label="boundaries={2}">
            <Pages
              label="Two boundaries"
              pageCount={50}
              defaultPage={25}
              boundaries={2}
            />
          </Case>
          <Case label="pageCount={250} · three-digit pages">
            <Pages label="Many pages" pageCount={250} defaultPage={124} />
          </Case>
          <Case label="pageCount={128400} · six-digit links wrap as whole items">
            <Pages
              label="Very many pages"
              pageCount={128400}
              defaultPage={64200}
            />
          </Case>
        </Pattern>
        <Pattern
          title="Parts"
          layout="stack"
          note="getHref renders every part as an anchor; without it they are buttons."
        >
          <Case label="getHref · links">
            <Pages label="Linked pages" pageCount={10} defaultPage={3} links />
          </Case>
          <Case label="pages only · no steps">
            <Pages
              label="Pages only"
              pageCount={5}
              defaultPage={3}
              steps={false}
            />
          </Case>
          <Case label="custom step children">
            <Pagination
              aria-label="Custom steps"
              className="justify-start"
              pageCount={10}
              defaultPage={4}
            >
              <PaginationContent>
                {({ page, pageCount }) => (
                  <>
                    <PaginationItem>
                      <PaginationPrevious>
                        <ArrowLeftIcon className="rtl:rotate-180" />
                        Newer
                      </PaginationPrevious>
                    </PaginationItem>
                    <PaginationItem>
                      <span className="px-2 text-sm text-muted-foreground tabular-nums">
                        Page {page} of {pageCount}
                      </span>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext>
                        Older
                        <ArrowRightIcon className="rtl:rotate-180" />
                      </PaginationNext>
                    </PaginationItem>
                  </>
                )}
              </PaginationContent>
            </Pagination>
          </Case>
          <Case label='PaginationLink size="icon-sm"'>
            <Pagination
              aria-label="Small links"
              className="justify-start"
              pageCount={5}
              defaultPage={2}
            >
              <PaginationContent>
                {({ items }) =>
                  items.map((item) => (
                    <PaginationItem key={item}>
                      {typeof item === "number" ? (
                        <PaginationLink page={item} size="icon-sm" />
                      ) : (
                        <PaginationEllipsis />
                      )}
                    </PaginationItem>
                  ))
                }
              </PaginationContent>
            </Pagination>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
