import type { Testimonial } from '../types'
import SectionTitle from './SectionTitle'
import TestimonialCard from './TestimonialCard'

interface TestimonialsProps {
  items: Testimonial[]
}

export default function Testimonials({ items }: TestimonialsProps) {
  return (
    <section className="section">
      <SectionTitle id="testimoni" title="Kata Pelanggan" />
      <div className="grid grid--3">
        {items.map((t) => (
          <TestimonialCard key={t.id} data={t} />
        ))}
      </div>
    </section>
  )
}
