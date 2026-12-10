import { useState } from 'react'
import type { MenuItem } from '../types'
import SectionTitle from './SectionTitle'
import CategoryFilter from './CategoryFilter'
import MenuCard from './MenuCard'

interface MenuSectionProps {
  items: MenuItem[]
  onAdd: (item: MenuItem) => void
}

export default function MenuSection({ items, onAdd }: MenuSectionProps) {
  const categories = ['Semua', ...Array.from(new Set(items.map((i) => i.category)))]
  const [active, setActive] = useState('Semua')
  const shown = active === 'Semua' ? items : items.filter((i) => i.category === active)

  return (
    <section className="section">
      <SectionTitle id="menu" title="Menu Kami" subtitle="Pilih favoritmu dan tambahkan ke pesanan." />
      <CategoryFilter categories={categories} active={active} onChange={setActive} />
      <div className="grid">
        {shown.map((item) => (
          <MenuCard key={item.id} item={item} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}
