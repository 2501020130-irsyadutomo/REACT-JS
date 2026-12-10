interface FooterProps {
  address: string
  hours: string
}

export default function Footer({ address, hours }: FooterProps) {
  return (
    <footer id="kontak" className="footer">
      <p>📍 {address}</p>
      <p>🕒 {hours}</p>
      <small>© {new Date().getFullYear()} Kopi Senja. Dibuat dengan React + TypeScript.</small>
    </footer>
  )
}
