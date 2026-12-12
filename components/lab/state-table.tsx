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
