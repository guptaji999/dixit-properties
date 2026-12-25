import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import logo from '../assets/logo.jpeg'
import { SITE } from '../data/site'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-navy-100 bg-white/95 shadow-[0_8px_30px_-12px_rgba(8,27,69,.35)] backdrop-blur-md'
          : 'border-transparent bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 ${
          scrolled ? 'h-[68px]' : 'h-20'
        }`}
      >
        <Link to="/" onClick={() => setOpen(false)} aria-label="Dixit Properties home">
          <img
            src={logo}
            alt="Dixit Properties — Buy, Sell, Invest"
            className={`w-auto mix-blend-multiply transition-all duration-500 ${scrolled ? 'h-12' : 'h-14'}`}
          />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `relative py-2 text-[15px] font-semibold transition-colors ${
                  isActive ? 'text-navy-900' : 'text-navy-900/60 hover:text-navy-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[3px] rounded-full bg-gold-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <motion.a
            href={`tel:${SITE.phone}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="btn-shine relative flex items-center gap-2 overflow-hidden rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white"
          >
            <Phone size={16} className="text-gold-400" />
            {SITE.phoneDisplay}
          </motion.a>
        </nav>

        <button
          className="rounded-lg p-2 text-navy-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * i }}
                >
                  <NavLink
                    to={l.to}
                    end
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-lg font-semibold ${
                        isActive ? 'bg-navy-900 text-white' : 'text-navy-900'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <a
                href={`tel:${SITE.phone}`}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gold-500 py-3 font-bold text-navy-900"
              >
                <Phone size={18} /> Call {SITE.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
