import { motion } from 'framer-motion'

export default function PageHero({ title, text }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-20 pt-36 text-white md:pb-24 md:pt-44">
      <div className="blueprint absolute inset-0" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute -right-32 -top-10 h-[380px] w-[380px] rounded-full bg-gold-500/20 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], x: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-gold-500 to-transparent"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.4, delay: 0.4 }}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <h1 className="overflow-hidden font-display text-5xl font-bold leading-tight md:text-7xl">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
        >
          {text}
        </motion.p>
      </div>
    </section>
  )
}
