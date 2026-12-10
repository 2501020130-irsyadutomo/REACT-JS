interface HeroProps {
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
}

export default function Hero({ title, subtitle, ctaLabel, ctaHref }: HeroProps) {
  return (
    <section id="beranda" className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Sejak 2020 · Diseduh dengan sepenuh hati</p>
        <h1>{title}</h1>
        <p className="hero__subtitle">{subtitle}</p>
        <a className="btn" href={ctaHref}>{ctaLabel}</a>
      </div>
    </section>
  )
}
