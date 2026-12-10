import type { MenuItem } from '../types'

interface OrderSummaryProps {
  items: MenuItem[]
  onClear: () => void
}

export default function OrderSummary({ items, onClear }: OrderSummaryProps) {
  if (items.length === 0) return null
  const total = items.reduce((sum, i) => sum + i.price, 0)

  return (
    <aside className="order" aria-live="polite">
      <span>🛒 {items.length} item · Rp {total.toLocaleString('id-ID')}</span>
      <button className="btn btn--small btn--light" onClick={onClear}>Kosongkan</button>
    </aside>
  )
}
