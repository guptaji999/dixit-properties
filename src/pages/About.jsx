import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Building2, FileText, Home as HomeIcon, Search, ShieldCheck, TrendingUp, Users, Eye } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import { AREAS, SITE, STATS } from '../data/site'

const pillars = [
  {
    icon: HomeIcon,
    title: 'Buy',
    text: 'Tell us your budget, area and purpose. We shortlist properties, take you for site visits, and check ownership papers before you commit.',
  },
  {
    icon: Building2,
    title: 'Sell',
    text: 'We help you price your property realistically, bring genuine buyers, and support you through agreement, payment and registry.',
  },
  {
    icon: TrendingUp,
    title: 'Invest',
    text: 'We point you to plots and flats in areas where roads, metro and new projects are expected to lift value, and we are upfront about the risks.',
  },
]

const steps = [
  { icon: Users, title: 'You tell us what you need', text: 'A short call or WhatsApp message about your budget, area and timeline.' },
  { icon: Search, title: 'We shortlist', text: 'Only properties that match, with honest pros and cons for each.' },
  { icon: Eye, title: 'Site visits', text: 'We go with you, so you see the property and the neighbourhood together.' },
  { icon: FileText, title: 'Paperwork and price', text: 'We check the documents and help you negotiate a fair price.' },
  { icon: ShieldCheck, title: 'Registry and handover', text: 'We stay until the registry is done and the keys are in the right hands.' },
]

export default function About() {
  return (
    <>
      <PageHero
        title="About Dixit Properties"
        text="A Delhi-based property consultancy helping families and investors buy, sell and invest across Noida, Faridabad, Palwal and Delhi-NCR."
      />

      {/* story */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <Reveal from="left">
            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              Property is a big decision. We keep it simple.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-900/75">
              Dixit Properties was started by {SITE.owner} from our office near Nehru Place with a simple belief: people
              should understand every step of a property deal before they put their money in.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-navy-900/75">
              We work with buyers, sellers and investors across Delhi-NCR. We tell you what is good about a property, what
              is not, and what it should really cost, even when that means saying no to a deal.
            </p>
          </Reveal>

          <Reveal from="right">
            <div className="relative overflow-hidden rounded-[28px] bg-navy-900 p-10 text-white">
              <div className="blueprint absolute inset-0" aria-hidden />
              <div className="relative grid grid-cols-2 gap-y-10">
                {STATS.map((s, i) => (
                  <motion.div key={s.label} whileHover={{ y: -6 }}>
                    <p className="font-display text-5xl font-bold text-gold-400">
                      <Counter to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-1 text-white/70">{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* what we do */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">What we do</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.12} from="zoom">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="group h-full rounded-3xl bg-white p-8 shadow-[0_20px_50px_-25px_rgba(8,27,69,.4)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 transition-all duration-500 group-hover:rotate-12 group-hover:bg-gold-500 group-hover:text-navy-900">
                    <p.icon size={26} />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70">{p.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* process: a real sequence, so it is numbered */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">How a deal works with us</h2>
          </Reveal>
          <div className="relative mt-14">
            <motion.div
              aria-hidden
              className="absolute left-[27px] top-2 w-[3px] origin-top rounded bg-gradient-to-b from-gold-500 to-navy-900"
              style={{ height: 'calc(100% - 16px)' }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
            <ol className="space-y-10">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} from="right" delay={i * 0.08} className="relative flex gap-6">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-xl font-bold text-gold-400 ring-4 ring-white">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-navy-900/70">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* areas */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white">
        <div className="blueprint absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Areas we cover</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {AREAS.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.1} from={i % 2 ? 'right' : 'left'}>
                <div className="h-full rounded-3xl border border-white/15 bg-white/[0.06] p-8 transition-colors hover:border-gold-500/70">
                  <h3 className="font-display text-3xl font-bold text-gold-400">{a.name}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{a.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold-500 py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center">
          <Reveal from="left">
            <h2 className="max-w-xl font-display text-4xl font-bold leading-tight text-navy-900">
              Have a property in mind? Let us talk.
            </h2>
          </Reveal>
          <Reveal from="right">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-navy-900 px-8 py-4 text-lg font-bold text-white transition-transform hover:scale-105"
            >
              Contact us
              <ArrowUpRight className="text-gold-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
