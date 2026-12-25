import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Building2, Home as HomeIcon, KeyRound, MessageCircle, Phone, TrendingUp } from 'lucide-react'
import Skyline from '../components/Skyline'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import OwnerCard from '../components/OwnerCard'
import { AREAS, SERVICES, SITE, STATS } from '../data/site'

const serviceIcons = { buy: HomeIcon, sell: Building2, invest: TrendingUp, rent: KeyRound }

function RotatingWord({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [words.length])
  return (
    <span className="relative block h-[1.15em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="block text-gold-400"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ───────────── HERO ───────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-20 pt-36 text-white md:pb-28 md:pt-44">
      <div className="blueprint absolute inset-0" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-navy-600/50 blur-[110px]"
        animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-1.5 w-1.5 rounded-full bg-gold-400/70"
          style={{ left: `${(i * 73) % 100}%`, top: `${(i * 41) % 90}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-sm font-medium text-gold-300"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold-400" />
            Buy · Sell · Invest
          </motion.p>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.08] sm:text-6xl lg:text-[4.2rem]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Your next property in
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <RotatingWord words={AREAS.map((a) => a.name)} />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
          >
            {SITE.owner} and the Dixit Properties team help you find, sell and invest in flats, plots, shops and land
            across Noida, Faridabad, Palwal and Delhi-NCR, and stay with you until the registry is done.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <motion.a
              href={`tel:${SITE.phone}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="btn-shine relative flex items-center gap-2 overflow-hidden rounded-full bg-gold-500 px-7 py-4 font-bold text-navy-900"
            >
              <Phone size={19} /> Call {SITE.phoneDisplay}
            </motion.a>
            <motion.a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Dixit Properties, I would like to know about a property.')}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold hover:bg-white/10"
            >
              <MessageCircle size={19} /> WhatsApp us
            </motion.a>
          </motion.div>
        </div>

        <div className="lg:col-span-6">
          <Skyline className="mx-auto w-full max-w-[560px]" />
        </div>
      </div>
    </section>
  )
}

/* ───────────── AREA MARQUEE ───────────── */
function Marquee() {
  const items = ['Noida', 'Faridabad', 'Palwal', 'Delhi-NCR', 'Kalkaji', 'Nehru Place']
  const row = [...items, ...items, ...items, ...items]
  return (
    <div className="marquee overflow-hidden border-y border-gold-500/40 bg-gold-500 py-4">
      <div className="marquee-track">
        {row.concat(row).map((t, i) => (
          <span key={i} className="mx-7 flex items-center gap-14 font-display text-xl font-semibold text-navy-900">
            {t}
            <span className="h-2 w-2 rotate-45 bg-navy-900" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ───────────── STATS ───────────── */
function Stats() {
  return (
    <section className="bg-mist py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-5 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} from="zoom" className="text-center">
            <p className="font-display text-5xl font-bold text-navy-900 md:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-navy-900/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────────── SERVICES (hover rows) ───────────── */
function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal from="left">
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            One team for every step of a property deal
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-navy-900/15">
          {SERVICES.map((s, i) => {
            const Icon = serviceIcons[s.key]
            return (
              <Reveal key={s.key} delay={i * 0.08}>
                <Link
                  to="/contact"
                  className="group relative flex items-center gap-5 overflow-hidden border-b border-navy-900/15 py-8 md:gap-10 md:py-10"
                >
                  <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-navy-900 transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-gold-500 group-hover:text-navy-900 md:ml-4">
                    <Icon size={26} />
                  </span>
                  <h3 className="relative z-10 w-28 font-display text-3xl font-bold transition-colors duration-500 group-hover:text-white md:w-48 md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="relative z-10 flex-1 text-navy-900/70 transition-colors duration-500 group-hover:text-white/85">
                    {s.text}
                  </p>
                  <ArrowUpRight
                    size={30}
                    className="relative z-10 hidden shrink-0 text-gold-500 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-300 md:mr-6 md:block"
                  />
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────── AREAS (interactive) ───────────── */
function Areas() {
  const [active, setActive] = useState(0)
  const area = AREAS[active]
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white">
      <div className="blueprint absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Where we work
          </h2>
          <p className="mt-4 max-w-xl text-white/70">Pick an area to see what we handle there and call us directly.</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="flex gap-3 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible">
            {AREAS.map((a, i) => (
              <button
                key={a.name}
                onClick={() => setActive(i)}
                className={`relative shrink-0 rounded-2xl px-6 py-5 text-left font-display text-2xl font-semibold transition-colors ${
                  i === active ? 'text-navy-900' : 'text-white/70 hover:text-white'
                }`}
              >
                {i === active && (
                  <motion.span
                    layoutId="area-pill"
                    className="absolute inset-0 rounded-2xl bg-gold-500"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative">{a.name}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={area.name}
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                transition={{ duration: 0.4 }}
                className="rounded-[28px] border border-white/15 bg-white/[0.06] p-8 backdrop-blur md:p-10"
              >
                <h3 className="font-display text-4xl font-bold text-gold-400">{area.name}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{area.blurb}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {area.types.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.07 }}
                      className="rounded-full border border-gold-500/50 px-4 py-1.5 text-sm text-gold-300"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href={`tel:${SITE.phone}`}
                    className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-navy-900 transition-transform hover:scale-105"
                  >
                    <Phone size={18} /> {SITE.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hello, I am interested in property in ${area.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
                  >
                    <MessageCircle size={18} /> Ask about {area.name}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────── OWNER ───────────── */
function Owner() {
  return (
    <section className="bg-mist py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal from="left">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Talk to the person who will handle your deal
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy-900/70">
            You will not be passed between departments. Nitin Dixit picks up the phone, visits the site with you and
            checks the paperwork. Save his contact and call whenever you have a question.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 font-bold text-navy-900 underline decoration-gold-500 decoration-[3px] underline-offset-[6px] transition-all hover:gap-4"
          >
            About Dixit Properties <ArrowUpRight size={20} />
          </Link>
        </Reveal>
        <Reveal from="right">
          <OwnerCard />
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── CTA ───────────── */
function CTA() {
  return (
    <section className="relative overflow-hidden bg-gold-500 py-20">
      <motion.div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-navy-900/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center">
        <Reveal from="left">
          <h2 className="max-w-xl font-display text-4xl font-bold leading-tight text-navy-900 md:text-5xl">
            Looking to buy, sell or invest this year?
          </h2>
        </Reveal>
        <Reveal from="right">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-navy-900 px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-105"
          >
            Send an enquiry
            <ArrowUpRight className="text-gold-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <Areas />
      <Owner />
      <CTA />
    </>
  )
}
