import { company, navLinks } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="bg-enotech-charcoal text-enotech-warm-white/70 px-6 md:px-10 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <div className="font-display uppercase text-xl text-enotech-warm-white">{company.name}</div>
          <div className="eyebrow text-enotech-orange mt-1">{company.tagline}</div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="tech-label hover:text-enotech-warm-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="tech-label space-y-1">
          <div>{company.phones.join(' / ')}</div>
          <div>{company.email}</div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 tech-label">
        <div className="max-w-xl">{company.address.join(' ')}</div>
        <div>GST: {company.gst} · GEMS: {company.gems}</div>
      </div>

      <div className="mt-6 tech-label text-enotech-warm-white/40">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  )
}
