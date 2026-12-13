import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

// A frozen replay isolates a kit change. A fresh cohort instead measures
// first attempts and must keep the same briefs, states and scoring rules.
const [before, after, mode = "replay"] = process.argv.slice(2)
assert(
  before && after && ["replay", "fresh"].includes(mode),
  "Usage: node evaluation/compare.mjs <previous>/summary.json <current>/summary.json [fresh]"
)
const [a, b] = [before, after].map((file) =>
  JSON.parse(readFileSync(file, "utf8"))
)
for (const field of ["briefs", "browser", "dependencies"])
  assert(
    a[field] && a[field] === b[field],
    "Unmatched " + field + ". Rerun the control."
  )
const ids = Object.keys(
  JSON.parse(readFileSync(new URL("./briefs.json", import.meta.url), "utf8"))
)
const rows = []
function compare(task, metric, old, value, higher = false) {
  assert(
    Number.isInteger(old) && Number.isInteger(value),
    task + " missing " + metric
  )
  if (old === value) return
  const regression = higher ? value < old : value > old
  rows.push({
    task,
    metric,
    old,
    value,
    result: regression ? "regressed" : "improved",
  })
  if (regression) process.exitCode = 1
}
compare("host", "typeErrors", a.typeErrors, b.typeErrors)
for (const id of ids) {
  const old = a.tasks[id]
  const current = b.tasks[id]
  assert(old && current, "Missing task " + id)
  if (mode === "replay")
    assert.equal(old.sha256, current.sha256, "Changed first attempt " + id)
  else assert.notEqual(old.sha256, current.sha256, "Reused first attempt " + id)
  compare(id, "completed", old.completed, current.completed, true)
  compare(id, "states", old.states, current.states, true)
  for (const metric of ["lint", "failures", "axeNodes"])
    compare(id, metric, old[metric], current[metric])
  if (old.review || current.review)
    console.log(id, "Inspect review flags", old.review, current.review)
}
console.log(mode, "on", ids.length, "briefs")
if (rows.length) console.table(rows)
else console.log("No change in measured counts")
