import type { Testimonial } from '../types'

interface TestimonialCardProps {
  data: Testimonial
}

export default function TestimonialCard({ data }: TestimonialCardProps) {
  return (
    <figure className="testi">
      <blockquote>“{data.quote}”</blockquote>
      <figcaption>
        <strong>{data.name}</strong> · {data.role}
      </figcaption>
    </figure>
  )
}
