import s from "./state-table.module.css"

export function StateTable({
  label,
  columns,
  rows,
}: {
  label: string
  columns: string[]
  rows: { name: string; id?: string; cells: React.ReactNode[] }[]
}) {
  return (
    <table className={s.states} aria-label={label}>
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">State</span>
          </th>
          {columns.map((column) => (
            <th scope="col" key={column}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, id, cells }) => (
          <tr key={name} id={id}>
            <th scope="row">{name}</th>
            {cells.map((cell, index) => (
              <td key={columns[index]}>
                <div className="flex justify-center">{cell}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Pair fields by behavior. On narrow screens each pair keeps its own heading,
// so an email address or validation message still gets a full line.
export function FieldStates({
  rows,
}: {
  rows: { name: string; empty: React.ReactNode; filled: React.ReactNode }[]
}) {
  return (
    <div className={s.fields}>
      <div aria-hidden className={s.legend}>
        <span>State</span>
        <span>Empty</span>
        <span>Filled</span>
      </div>
      {rows.map(({ name, empty, filled }) => (
        <div className={s.pair} key={name} role="group" aria-label={name}>
          <span className="text-sm">{name}</span>
          {empty}
          {filled}
        </div>
      ))}
    </div>
  )
}
