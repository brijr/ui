export function PairedType() {
  return (
    <section className="@container">
      <div className="grid gap-6 text-xl leading-snug tracking-tight text-foreground @2xl:grid-cols-2 @2xl:text-2xl @2xl:leading-snug">
        <h3>Process</h3>
        <div>
          <p>One block per color.</p>
          <p className="text-muted-foreground">One pass per block.</p>
          <div className="mt-8 max-w-132 space-y-4 text-base leading-relaxed text-pretty text-muted-foreground @2xl:mt-12">
            <p>
              We start with the palest ink. The yellow of the sky goes down
              first, all the way to the water’s edge.
            </p>
            <p>
              The next block carries the blue of the hills. Where the two colors
              overlap, a thin green line appears on the horizon.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
