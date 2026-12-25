import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import Tilt from './Tilt'
import { SITE } from '../data/site'

function saveContact() {
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${SITE.owner}`,
    `ORG:${SITE.name}`,
    'TITLE:Property Consultant',
    `TEL;TYPE=CELL:${SITE.phone}`,
    `EMAIL:${SITE.email}`,
    'ADR;TYPE=WORK:;;C-44 Flat No. 3 Backside Kalkaji Near Nehru Place;New Delhi;;110019;India',
    'END:VCARD',
  ].join('\n')
  const url = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'Nitin-Dixit-Dixit-Properties.vcf'
  a.click()
  URL.revokeObjectURL(url)
}

export default function OwnerCard() {
  return (
    <Tilt className="mx-auto w-full max-w-md" max={8}>
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-800 to-navy-950 p-8 text-white shadow-[0_40px_80px_-30px_rgba(8,27,69,.8)]">
        <div className="blueprint absolute inset-0 opacity-70" aria-hidden />
        <motion.div
          aria-hidden
          className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-500/25 blur-3xl"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <div className="relative">
          <div className="flex items-center gap-5">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-3xl font-bold text-navy-900">
              ND
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full border-2 border-gold-300"
                animate={{ scale: [1, 1.35], opacity: [0.8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold">{SITE.owner}</h3>
              <p className="text-gold-300">Founder, {SITE.name}</p>
            </div>
          </div>

          <ul className="mt-8 space-y-4 text-[15px]">
            <li>
              <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 transition-colors hover:text-gold-300">
                <Phone size={18} className="text-gold-400" /> {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-gold-300">
                <Mail size={18} className="shrink-0 text-gold-400" /> {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" /> {SITE.address}
            </li>
          </ul>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <motion.a
              href={`tel:${SITE.phone}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center gap-2 rounded-xl bg-gold-500 py-3 font-bold text-navy-900"
            >
              <Phone size={17} /> Call now
            </motion.a>
            <motion.button
              onClick={saveContact}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/25 py-3 font-semibold hover:bg-white/10"
            >
              <Download size={17} /> Save contact
            </motion.button>
          </div>
        </div>
      </div>
    </Tilt>
  )
}
