// src/components/SuccessModal.jsx
import { motion, AnimatePresence } from 'framer-motion'
import CrocodileAvatar from './CrocodileAvatar'

const confettiItems = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  emoji: ['🐊', '✨', '☕', '🎉', '💚'][i % 5],
  x: (Math.random() - 0.5) * 200,
  y: (Math.random() - 0.5) * 200,
  rotate: Math.random() * 360,
}))

export default function SuccessModal({ show, orderId, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: 'spring', damping: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
          >
            <CrocodileAvatar mood="excited" size="lg" />

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-[family-name:var(--font-display)] text-2xl text-swamp mt-4"
            >
              Order Masuk! 🎉
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-[family-name:var(--font-body)] text-croc-green mt-2"
            >
              Order ID: <span className="font-bold">{orderId}</span>
            </motion.p>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-[family-name:var(--font-body)] text-croc-green/70 mt-1 text-sm"
            >
              Data sudah tersimpan di spreadsheet 🐊✨
            </motion.p>

            {/* Confetti */}
            {confettiItems.map((item) => (
              <motion.div
                key={item.id}
                className="absolute text-2xl left-1/2 top-1/2"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: item.x,
                  y: item.y,
                  opacity: 0,
                  rotate: item.rotate,
                }}
                transition={{ duration: 1, delay: 0.1 * item.id }}
              >
                {item.emoji}
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={onClose}
              className="cursor-pointer mt-6 px-8 py-3 bg-gradient-to-r from-croc-green to-croc-light text-white font-[family-name:var(--font-display)] rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              Siap! 🐊
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}