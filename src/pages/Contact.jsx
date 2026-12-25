import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import OwnerCard from '../components/OwnerCard'
import { AREAS, SITE } from '../data/site'

const empty = { name: '', phone: '', email: '', interest: 'Buy', area: 'Noida', message: '' }

const field =
  'w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-navy-900 outline-none transition-all placeholder:text-navy-900/35 focus:border-gold-500 focus:ring-4 focus:ring-gold-500/20'

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const mailtoFallback = () => {
    const body =
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || '-'}\n` +
      `Looking to: ${form.interest}\nArea: ${form.area}\n\n${form.message}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Property enquiry from ${form.name}`,
    )}&body=${encodeURIComponent(body)}`
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Sends the enquiry straight to the owner's inbox (FormSubmit.co – free, no backend needed)
      const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New property enquiry from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
          Name: form.name,
          Phone: form.phone,
          Email: form.email || 'not given',
          'Looking to': form.interest,
          Area: form.area,
          Message: form.message || 'no message',
        }),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        title="Contact us"
        text="Call, message on WhatsApp or send an enquiry. We usually reply the same day."
      />

      {/* quick contacts */}
      <section className="bg-mist py-14">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-3">
          {[
            { icon: Phone, title: 'Call', text: SITE.phoneDisplay, href: `tel:${SITE.phone}` },
            {
              icon: MessageCircle,
              title: 'WhatsApp',
              text: 'Chat with us',
              href: `https://wa.me/${SITE.whatsapp}`,
              ext: true,
            },
            { icon: Mail, title: 'Email', text: SITE.email, href: `mailto:${SITE.email}` },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} from="zoom">
              <motion.a
                href={c.href}
                target={c.ext ? '_blank' : undefined}
                rel={c.ext ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -6 }}
                className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-[0_15px_40px_-22px_rgba(8,27,69,.5)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-navy-900">
                  <c.icon size={22} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold">{c.title}</span>
                  <span className="block break-all text-sm text-navy-900/65">{c.text}</span>
                </span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* form + card */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2">
          <Reveal from="left">
            <h2 className="font-display text-4xl font-bold">Send an enquiry</h2>
            <p className="mt-3 text-navy-900/70">Your details go straight to our inbox and we will call you back.</p>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Your name</span>
                  <input className={field} name="name" required value={form.name} onChange={onChange} placeholder="Full name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Mobile number</span>
                  <input
                    className={field}
                    name="phone"
                    type="tel"
                    required
                    pattern="[0-9+\s-]{10,15}"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="10-digit number"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">Email (optional)</span>
                <input className={field} name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">I want to</span>
                  <select className={field} name="interest" value={form.interest} onChange={onChange}>
                    {['Buy', 'Sell', 'Invest', 'Rent'].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Area</span>
                  <select className={field} name="area" value={form.area} onChange={onChange}>
                    {AREAS.map((a) => (
                      <option key={a.name}>{a.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">Message</span>
                <textarea
                  className={`${field} resize-none`}
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Property type, budget, any details that help us..."
                />
              </label>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn-shine relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-navy-900 py-4 text-lg font-bold text-white disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <motion.span
                      className="h-5 w-5 rounded-full border-2 border-white/30 border-t-gold-400"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={19} className="text-gold-400" /> Send enquiry
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {status === 'sent' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-3 rounded-xl border border-green-300 bg-green-50 p-4 text-green-900"
                    role="status"
                  >
                    <CheckCircle2 className="mt-0.5 shrink-0" size={20} />
                    Enquiry sent. We will call you back soon.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-900"
                    role="alert"
                  >
                    <p className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 shrink-0" size={20} />
                      We could not send the form. Check your internet and try again, or{' '}
                      <button type="button" onClick={mailtoFallback} className="font-bold underline">
                        send it from your email app
                      </button>
                      .
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal from="right" className="self-start">
            <OwnerCard />
          </Reveal>
        </div>
      </section>

      {/* map */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold">Visit our office</h2>
            <p className="mt-3 flex items-start gap-2 text-navy-900/70">
              <MapPin size={20} className="mt-0.5 shrink-0 text-gold-600" /> {SITE.address}
            </p>
          </Reveal>
          <Reveal from="zoom" className="mt-8">
            <div className="overflow-hidden rounded-[28px] border-4 border-white shadow-[0_30px_70px_-30px_rgba(8,27,69,.6)]">
              <iframe
                title="Dixit Properties office location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
                className="h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-bold text-white transition-transform hover:scale-105"
              >
                <MapPin size={18} className="text-gold-400" /> Get directions
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 font-bold text-navy-900 transition-transform hover:scale-105"
              >
                <Phone size={18} /> Call before you visit
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
