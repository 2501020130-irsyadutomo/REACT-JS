interface CategoryFilterProps {
  categories: string[]
  active: string
  onChange: (category: string) => void
}

export default function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  return (
    <div className="filter" role="tablist">
      {categories.map((c) => (
        <button
          key={c}
          role="tab"
          aria-selected={active === c}
          className={`filter__btn ${active === c ? 'is-active' : ''}`}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  )
}
