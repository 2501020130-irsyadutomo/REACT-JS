import { useState } from 'react'
import type { MenuItem } from './types'
import { menuItems, testimonials } from './data/menu'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import About from './components/About'
import Testimonials from './components/Testimonials'
import OrderSummary from './components/OrderSummary'
import Footer from './components/Footer'

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

export default function App() {
  const [order, setOrder] = useState<MenuItem[]>([])

  return (
    <>
      <Navbar brand="Kopi Senja" links={navLinks} />
      <Hero
        title="Secangkir Hangat di Setiap Senja"
        subtitle="Kopi nusantara pilihan, diseduh segar untuk menemani harimu."
        ctaLabel="Lihat Menu"
        ctaHref="#menu"
      />
      <MenuSection items={menuItems} onAdd={(item) => setOrder((prev) => [...prev, item])} />
      <About />
      <Testimonials items={testimonials} />
      <OrderSummary items={order} onClear={() => setOrder([])} />
      <Footer address="Jl. Merdeka No. 12, Jakarta" hours="Setiap hari, 09.00 - 22.00 WIB" />
    </>
  )
}
