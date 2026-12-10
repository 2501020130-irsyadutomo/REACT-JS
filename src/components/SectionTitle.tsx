interface SectionTitleProps {
  id?: string
  title: string
  subtitle?: string
}

export default function SectionTitle({ id, title, subtitle }: SectionTitleProps) {
  return (
    <div id={id} className="section-title">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
