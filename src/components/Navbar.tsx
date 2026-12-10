interface NavbarProps {
  brand: string
  links: { label: string; href: string }[]
}

export default function Navbar({ brand, links }: NavbarProps) {
  return (
    <header className="navbar">
      <a href="#beranda" className="navbar__brand">☕ {brand}</a>
      <nav>
        <ul className="navbar__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
