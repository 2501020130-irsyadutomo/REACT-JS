import type { MenuItem } from '../types'

interface MenuCardProps {
  item: MenuItem
  onAdd: (item: MenuItem) => void
}

const formatRupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

export default function MenuCard({ item, onAdd }: MenuCardProps) {
  return (
    <article className="card">
      <div className="card__emoji" aria-hidden="true">{item.emoji}</div>
      <span className="card__tag">{item.category}</span>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="card__footer">
        <strong>{formatRupiah(item.price)}</strong>
        <button className="btn btn--small" onClick={() => onAdd(item)}>+ Tambah</button>
      </div>
    </article>
  )
}
