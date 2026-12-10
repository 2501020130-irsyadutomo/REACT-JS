export type MenuCategory = 'Kopi' | 'Non-Kopi' | 'Makanan'

export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: MenuCategory
  emoji: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  quote: string
}
