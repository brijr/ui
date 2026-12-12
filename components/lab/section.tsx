import s from "./page.module.css"

/** "With icon" becomes "with-icon", for links to a section. */
export function sectionId(title: string) {
  return title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")
}

export function LabSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={sectionId(title)} className={s.section}>
      <h2 className="text-base font-medium">{title}</h2>
      <div className={s.body}>{children}</div>
    </section>
  )
}
