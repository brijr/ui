/** Which dataset a stress fixture renders. Dev-only; see `app/stress`. */
export const datasets = ["demo", "worst", "empty", "one", "huge"] as const

export type Dataset = (typeof datasets)[number]

export type StressFixture = {
  name: string
  title: string
  /** Renders the components under test with one dataset. */
  Render: React.ComponentType<{ data: Dataset }>
}
