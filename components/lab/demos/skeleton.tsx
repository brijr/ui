import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import { Case, Demo, Pattern } from "../demo"

export default function SkeletonDemo() {
  return (
    <>
      <Demo title="Example" preview="card">
        <div className="flex w-full items-center gap-3">
          <div className="size-10 shrink-0 overflow-hidden rounded-full">
            <Skeleton className="size-full" />
          </div>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      </Demo>
      <Demo
        title="Shapes"
        note="Skeleton sets rounded-md, bg-foreground/10 and a pulse. Size comes from layout classes; the circle is clipped by its parent."
      >
        <Case label="text line · h-4 w-48" className="self-end">
          <Skeleton className="h-4 w-48" />
        </Case>
        <Case label="block · h-20 w-32" className="self-end">
          <Skeleton className="h-20 w-32" />
        </Case>
        <Case label="circle · size-10" className="self-end">
          <div className="size-10 overflow-hidden rounded-full">
            <Skeleton className="size-full" />
          </div>
        </Case>
        <Case label="square · size-10" className="self-end">
          <Skeleton className="size-10" />
        </Case>
        <Case label="button · h-9 w-24" className="self-end">
          <Skeleton className="h-9 w-24" />
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Text" layout="stack">
          <Case label="paragraph" className="w-full max-w-md">
            <div className="flex w-full flex-col gap-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </Case>
          <Case label="heading + lines" className="w-full max-w-md">
            <div className="flex w-full flex-col gap-3">
              <Skeleton className="h-6 w-1/2" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>
          </Case>
        </Pattern>
        <Pattern title="Composed">
          <Case label="card" className="w-72">
            <Card className="w-full">
              <div className="px-4">
                <Skeleton className="aspect-video w-full" />
              </div>
              <CardHeader>
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="mt-1 h-4 w-full" />
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Skeleton className="h-9 w-20" />
                  <Skeleton className="h-9 w-20" />
                </div>
              </CardContent>
            </Card>
          </Case>
          <Case label="list" className="w-80">
            <div className="flex w-full flex-col gap-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="size-9 shrink-0 overflow-hidden rounded-full">
                    <Skeleton className="size-full" />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <Skeleton className="h-6 w-12" />
                </div>
              ))}
            </div>
          </Case>
        </Pattern>
        <Pattern title="Table rows" layout="stack">
          <Case label="loading table" className="w-full max-w-xl">
            <div className="flex w-full flex-col divide-y">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 py-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-4 w-14" />
                </div>
              ))}
            </div>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
