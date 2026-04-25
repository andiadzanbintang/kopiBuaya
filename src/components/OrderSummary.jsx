// src/components/OrderSummary.jsx
import { motion, AnimatePresence } from 'framer-motion'
import CrocodileAvatar from './CrocodileAvatar'

export default function OrderSummary({ cart, totalPrice, onSubmit, isSubmitting }) {
  const hasItems = cart.some((c) => c.qty > 0)

  return (
    <motion.div
      layout
      className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-xl border-2 border-croc-lighter"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-[family-name:var(--font-display)] text-swamp text-xl">
          🧾 Order Summary
        </h2>
        <CrocodileAvatar mood={hasItems ? 'excited' : 'idle'} size="sm" />
      </div>

      <AnimatePresence mode="popLayout">
        {cart.filter((c) => c.qty > 0).length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center text-croc-green/60 font-[family-name:var(--font-body)] py-4"
          >
            Belum ada pesanan nih... 🐊
          </motion.p>
        ) : (
          <motion.div key="items" className="space-y-2">
            {cart
              .filter((c) => c.qty > 0)
              .map((c) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex justify-between font-[family-name:var(--font-body)] text-swamp"
                >
                  <span className="font-semibold">
                    {c.name} × {c.qty}
                  </span>
                  <span className="font-bold">
                    Rp {(c.price * c.qty).toLocaleString('id-ID')}
                  </span>
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Total */}
      <motion.div
        layout
        className="mt-4 pt-4 border-t-2 border-dashed border-croc-lightest flex justify-between items-center"
      >
        <span className="font-[family-name:var(--font-display)] text-swamp text-lg">
          TOTAL
        </span>
        <motion.span
          key={totalPrice}
          initial={{ scale: 1.3, color: '#f59e0b' }}
          animate={{ scale: 1, color: '#1b4332' }}
          className="font-[family-name:var(--font-display)] text-2xl"
        >
          Rp {totalPrice.toLocaleString('id-ID')}
        </motion.span>
      </motion.div>

      {/* Submit */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        disabled={!hasItems || isSubmitting}
        onClick={onSubmit}
        className="cursor-pointer mt-4 w-full py-3 rounded-xl font-[family-name:var(--font-display)] text-lg text-white bg-gradient-to-r from-croc-green to-croc-light hover:from-croc-dark hover:to-croc-green disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
      >
        {isSubmitting ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="inline-block"
          >
            🐊
          </motion.span>
        ) : (
          '🐊 Submit Order!'
        )}
      </motion.button>
    </motion.div>
  )
}