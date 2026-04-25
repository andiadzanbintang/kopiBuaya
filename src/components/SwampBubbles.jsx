// src/components/SwampBubbles.jsx
import { motion } from 'framer-motion'

const bubbles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  size: Math.random() * 20 + 8,
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 3,
}))

export default function SwampBubbles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full bg-croc-light/20"
          style={{
            left: `${b.x}%`,
            width: b.size,
            height: b.size,
            bottom: -20,
          }}
          animate={{
            y: [0, -1200],
            opacity: [0.6, 0],
            scale: [1, 0.5],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}