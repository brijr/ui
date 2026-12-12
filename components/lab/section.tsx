import s from "./page.module.css"

/** "With icon" becomes "with-icon", for links to a section. */
export function sectionId(title: string) {
  return title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")
}

export function LabSection({
  title,
  actions,
  children,
}: {
  title: string
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section id={sectionId(title)} className={s.section}>
      {actions ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-medium">{title}</h2>
          <div data-lab-press="demo">{actions}</div>
        </div>
      ) : (
        <h2 className="text-base font-medium">{title}</h2>
      )}
      <div className={s.body}>{children}</div>
    </section>
  )
}
