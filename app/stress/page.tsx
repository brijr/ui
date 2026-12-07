import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { StressList } from "@/components/lab/stress/list"
import { DatasetToggle } from "@/components/lab/stress/toggle"
import { datasets, type Dataset } from "@/components/lab/stress/types"

export const metadata: Metadata = {
  title: "Stress",
  robots: { index: false },
}

type Props = {
  searchParams: Promise<{ data?: string; only?: string; dir?: string }>
}

/**
 * Dev-only: every stress fixture with one dataset, chosen by `?data=`.
 * `?only=avatar,badge` narrows the page; `?dir=rtl` mirrors it.
 */
export default async function StressPage({ searchParams }: Props) {
  if (process.env.NODE_ENV === "production") notFound()

  const params = await searchParams
  const data: Dataset = datasets.includes(params.data as Dataset)
    ? (params.data as Dataset)
    : "demo"
  return (
    <div dir={params.dir === "rtl" ? "rtl" : undefined} className="pb-24">
      <StressList data={data} only={params.only?.split(",")} />
      <Suspense>
        <DatasetToggle value={data} />
      </Suspense>
    </div>
  )
}
