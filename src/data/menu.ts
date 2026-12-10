import type { MenuItem, Testimonial } from '../types'

export const menuItems: MenuItem[] = [
  { id: 1, name: 'Kopi Susu Senja', description: 'Espresso, susu segar, dan gula aren khas kedai.', price: 22000, category: 'Kopi', emoji: '☕' },
  { id: 2, name: 'Americano', description: 'Espresso ganda dengan air panas, bersih dan tegas.', price: 18000, category: 'Kopi', emoji: '🫖' },
  { id: 3, name: 'V60 Gayo', description: 'Seduh manual biji Gayo, aroma floral dan manis.', price: 28000, category: 'Kopi', emoji: '🌿' },
  { id: 4, name: 'Matcha Latte', description: 'Matcha premium dengan susu creamy.', price: 24000, category: 'Non-Kopi', emoji: '🍵' },
  { id: 5, name: 'Cokelat Panas', description: 'Cokelat pekat dengan marshmallow.', price: 22000, category: 'Non-Kopi', emoji: '🍫' },
  { id: 6, name: 'Croissant Butter', description: 'Renyah di luar, lembut di dalam.', price: 20000, category: 'Makanan', emoji: '🥐' },
  { id: 7, name: 'Roti Bakar Cokelat', description: 'Roti tebal dengan cokelat leleh dan keju.', price: 17000, category: 'Makanan', emoji: '🍞' },
  { id: 8, name: 'Pisang Goreng Madu', description: 'Pisang kepok goreng dengan siraman madu.', price: 15000, category: 'Makanan', emoji: '🍌' },
]

export const testimonials: Testimonial[] = [
  { id: 1, name: 'Rina', role: 'Mahasiswi', quote: 'Tempat favorit buat ngerjain tugas, wifi kencang dan kopinya enak.' },
  { id: 2, name: 'Dimas', role: 'Freelancer', quote: 'Kopi susu gula arennya juara. Suasananya tenang banget.' },
  { id: 3, name: 'Sari', role: 'Karyawan', quote: 'Pas buat ngobrol santai sepulang kerja. Croissant-nya wajib coba!' },
]
