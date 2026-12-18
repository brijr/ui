import type { Metadata } from "next"
import { headers } from "next/headers"
import { notFound } from "next/navigation"

import { FormsHarness } from "@/components/lab/harness/forms"

export const metadata: Metadata = {
  title: "Forms harness",
  robots: { index: false },
}

/**
 * Every control that holds a form value, for tests/forms.spec.ts. Like /stress
 * it is for development: a production build serves it only to a request that
 * sends `x-harness: forms`, which the suite does. It holds a password field,
 * which a page people can find would show to their password managers.
 */
export default async function FormsHarnessPage() {
  if (
    process.env.NODE_ENV === "production" &&
    (await headers()).get("x-harness") !== "forms"
  ) {
    notFound()
  }
  return <FormsHarness />
}
