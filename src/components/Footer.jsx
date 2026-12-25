import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import logo from '../assets/logo.jpeg'
import { AREAS, SITE } from '../data/site'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="blueprint absolute inset-0 opacity-60" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-gold-500 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="inline-block rounded-2xl bg-white p-3">
            <img src={logo} alt="Dixit Properties" className="h-16 w-auto" />
          </div>
          <p className="mt-5 max-w-sm leading-relaxed text-white/70">
            Buy, sell and invest in property across Noida, Faridabad, Palwal and the wider Delhi-NCR, with one person
            looking after your deal from first call to registry.
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-display text-lg font-semibold text-gold-400">Pages</h3>
          <ul className="mt-4 space-y-3 text-white/75">
            {[
              ['/', 'Home'],
              ['/about', 'About us'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="inline-block transition-all hover:translate-x-1 hover:text-gold-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-display text-lg font-semibold text-gold-400">We work in</h3>
          <ul className="mt-4 space-y-2 text-white/75">
            {AREAS.map((a) => (
              <li key={a.name}>{a.name}</li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <h3 className="font-display text-lg font-semibold text-gold-400">Get in touch</h3>
          <ul className="mt-4 space-y-4 text-white/80">
            <li>
              <a href={`tel:${SITE.phone}`} className="group flex items-start gap-3 transition-colors hover:text-gold-300">
                <Phone size={18} className="mt-1 shrink-0 text-gold-400" />
                <span>
                  {SITE.owner}
                  <br />
                  <span className="font-semibold text-white group-hover:text-gold-300">{SITE.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-start gap-3 break-all transition-colors hover:text-gold-300">
                <Mail size={18} className="mt-1 shrink-0 text-gold-400" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(SITE.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-gold-300"
              >
                <MapPin size={18} className="mt-1 shrink-0 text-gold-400" />
                {SITE.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  )
}
