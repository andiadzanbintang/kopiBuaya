// src/components/CrocodileAvatar.jsx
import { motion } from 'framer-motion'

export default function CrocodileAvatar({ mood = 'happy', size = 'md' }) {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48',
  }

  return (
    <motion.div
      className={`${sizes[size]} relative select-none mx-auto`}
      animate={
        mood === 'excited'
          ? { rotate: [0, -5, 5, -5, 0], scale: [1, 1.1, 1] }
          : mood === 'happy'
          ? { y: [0, -4, 0] }
          : { scale: [1, 0.97, 1] }
      }
      transition={{
        duration: mood === 'excited' ? 0.6 : 2,
        repeat: Infinity,
        repeatType: 'loop',
      }}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Body */}
        <ellipse cx="100" cy="130" rx="55" ry="40" fill="#40916c" />

        {/* Head */}
        <ellipse cx="100" cy="85" rx="45" ry="38" fill="#52b788" />

        {/* Snout */}
        <ellipse cx="100" cy="105" rx="32" ry="15" fill="#74c69d" />

        {/* Eyes - white */}
        <circle cx="78" cy="72" r="12" fill="white" />
        <circle cx="122" cy="72" r="12" fill="white" />

        {/* Pupils - animated with transform instead of cx */}
        <motion.g
          animate={{ x: [0, 2, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <circle cx="80" cy="72" r="6" fill="#1b4332" />
          <circle cx="124" cy="72" r="6" fill="#1b4332" />
        </motion.g>

        {/* Eye shine */}
        <circle cx="82" cy="69" r="2" fill="white" />
        <circle cx="126" cy="69" r="2" fill="white" />

        {/* Nostrils */}
        <circle cx="92" cy="98" r="3" fill="#2d6a4f" />
        <circle cx="108" cy="98" r="3" fill="#2d6a4f" />

        {/* Mouth */}
        {mood === 'excited' ? (
          <>
            <path
              d="M 75 112 Q 100 130 125 112"
              stroke="#1b4332"
              strokeWidth="3"
              fill="#ff6b6b"
            />
            {/* Teeth */}
            <rect x="88" y="112" width="5" height="6" rx="1" fill="white" />
            <rect x="97" y="112" width="5" height="6" rx="1" fill="white" />
            <rect x="106" y="112" width="5" height="6" rx="1" fill="white" />
          </>
        ) : (
          <path
            d="M 80 112 Q 100 124 120 112"
            stroke="#1b4332"
            strokeWidth="2.5"
            fill="none"
          />
        )}

        {/* Cheek blush */}
        <ellipse cx="65" cy="90" rx="8" ry="5" fill="#ff9999" opacity="0.4" />
        <ellipse cx="135" cy="90" rx="8" ry="5" fill="#ff9999" opacity="0.4" />

        {/* Arms */}
        <motion.g
          animate={mood === 'excited' ? { rotate: [0, -15, 0] } : {}}
          transition={{ duration: 0.4, repeat: Infinity }}
          style={{ transformOrigin: '65px 135px' }}
        >
          <ellipse cx="52" cy="135" rx="12" ry="8" fill="#52b788" />
        </motion.g>
        <motion.g
          animate={mood === 'excited' ? { rotate: [0, 15, 0] } : {}}
          transition={{ duration: 0.4, repeat: Infinity }}
          style={{ transformOrigin: '135px 135px' }}
        >
          <ellipse cx="148" cy="135" rx="12" ry="8" fill="#52b788" />
        </motion.g>

        {/* Belly */}
        <ellipse cx="100" cy="138" rx="30" ry="22" fill="#b7e4c7" />

        {/* Tail - use transform instead of animated d */}
        <motion.g
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '45px 145px' }}
        >
          <path
            d="M 45 145 Q 25 140 15 155 Q 10 165 20 163"
            stroke="#40916c"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>
      </svg>
    </motion.div>
  )
}