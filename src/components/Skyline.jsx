import { motion } from 'framer-motion'

// Animated skyline built from the shapes in the Dixit Properties logo:
// a gabled house, a cluster of towers and a gold wave. It "builds" itself on load.
const grow = (delay) => ({
  initial: { scaleY: 0 },
  animate: { scaleY: 1 },
  transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] },
  style: { transformBox: 'fill-box', transformOrigin: 'bottom' },
})

function Windows({ x, y, cols, rows, gapX = 13, gapY = 18, w = 7, h = 9, delay = 1.4, tone = '#E0B04F' }) {
  const items = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c
      const lit = (i * 7 + r * 3) % 5 !== 0
      items.push(
        <motion.rect
          key={i}
          x={x + c * gapX}
          y={y + r * gapY}
          width={w}
          height={h}
          rx="1"
          fill={tone}
          initial={{ opacity: 0 }}
          animate={lit ? { opacity: [0, 0.95, 0.55, 0.95] } : { opacity: 0.12 }}
          transition={{
            delay: delay + ((i * 37) % 17) * 0.07,
            duration: 3 + (i % 4),
            repeat: lit ? Infinity : 0,
            repeatType: 'mirror',
          }}
        />,
      )
    }
  }
  return <g>{items}</g>
}

export default function Skyline({ className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 540 430"
      className={className}
      role="img"
      aria-label="Animated illustration of a house and towers"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4F7FF" />
          <stop offset="100%" stopColor="#9DB3E0" />
        </linearGradient>
        <linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B52A8" />
          <stop offset="100%" stopColor="#123071" />
        </linearGradient>
        <linearGradient id="goldfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6B656" />
          <stop offset="100%" stopColor="#B88729" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C9993A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#C9993A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="380" cy="150" r="190" fill="url(#halo)" />

      {/* towers */}
      <motion.rect x="225" y="205" width="40" height="185" fill="url(#goldfill)" {...grow(0.55)} />
      <motion.rect x="272" y="140" width="52" height="250" fill="url(#blue)" {...grow(0.4)} />
      <motion.rect x="332" y="55" width="74" height="335" fill="url(#tower)" {...grow(0.15)} />
      <motion.rect x="414" y="110" width="46" height="280" fill="url(#blue)" {...grow(0.3)} />
      <motion.rect x="468" y="175" width="42" height="215" fill="url(#goldfill)" {...grow(0.5)} />

      <Windows x={284} y={158} cols={3} rows={11} gapX={15} gapY={20} w={8} h={10} tone="#E0B04F" />
      <Windows x={344} y={75} cols={4} rows={15} gapX={16} gapY={20} w={9} h={10} tone="#123071" delay={1.8} />
      <Windows x={426} y={128} cols={3} rows={12} gapX={13} gapY={20} w={7} h={10} tone="#E0B04F" delay={2.1} />

      {/* house */}
      <motion.path
        d="M30 262 L140 178 L250 262"
        fill="none"
        stroke="#E0B04F"
        strokeWidth="9"
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, delay: 0.9, ease: 'easeInOut' }}
      />
      <motion.rect x="62" y="262" width="156" height="128" rx="3" fill="url(#blue)" {...grow(0.7)} />
      <Windows x={102} y={288} cols={2} rows={2} gapX={34} gapY={32} w={22} h={22} delay={1.7} tone="#E0B04F" />
      <motion.rect x="118" y="340" width="40" height="50" rx="2" fill="#081B45" {...grow(1.1)} />

      {/* gold wave */}
      <motion.path
        d="M0 384 C 90 352, 170 410, 270 380 S 450 346, 540 366"
        fill="none"
        stroke="#C9993A"
        strokeWidth="7"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 1.2, ease: 'easeInOut' }}
      />
      <rect x="0" y="396" width="540" height="2" fill="#ffffff" opacity="0.08" />
    </motion.svg>
  )
}
