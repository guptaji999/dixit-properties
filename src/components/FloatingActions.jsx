import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { SITE } from '../data/site'

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <motion.a
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Dixit Properties, I would like to know about a property.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl"
      >
        <MessageCircle size={24} />
      </motion.a>
      <motion.a
        href={`tel:${SITE.phone}`}
        aria-label="Call Dixit Properties"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        className="pulse-ring flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gold-500 text-navy-900 shadow-xl"
      >
        <Phone size={22} />
      </motion.a>
    </div>
  )
}
