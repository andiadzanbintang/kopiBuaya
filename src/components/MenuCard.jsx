// src/components/MenuCard.jsx
import { motion } from 'framer-motion'

const emojis = {
  'Es Kopi Buaya': '☕',
  'Santapan Buaya': '🍛',
  'Kudapan Buaya': '🍢',
  'Bundling (1 Coffee + 1 Food)': '🎁',
}

export default function MenuCard({ item, qty, onAdd, onRemove }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-2 border-croc-lightest hover:border-croc-light transition-colors"
    >
      <div className="flex items-center gap-3">
        <motion.span
          className="text-4xl"
          animate={qty > 0 ? { rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {emojis[item.name] || '🐊'}
        </motion.span>
        <div className="flex-1 min-w-0">
          <h3 className="font-[family-name:var(--font-display)] text-swamp text-sm leading-tight">
            {item.name}
          </h3>
          <p className="font-[family-name:var(--font-body)] text-croc-green font-extrabold text-lg">
            Rp {item.price.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 mt-3">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={onRemove}
          disabled={qty === 0}
          className="w-10 h-10 rounded-xl bg-red-100 text-red-500 font-bold text-xl flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-red-200 transition-colors cursor-pointer"
        >
          −
        </motion.button>

        <motion.span
          key={qty}
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-10 text-center font-[family-name:var(--font-display)] text-2xl text-swamp"
        >
          {qty}
        </motion.span>

        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={onAdd}
          className="w-10 h-10 rounded-xl bg-croc-light text-white font-bold text-xl flex items-center justify-center hover:bg-croc-green transition-colors cursor-pointer"
        >
          +
        </motion.button>
      </div>

      {qty > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 text-center"
        >
          <span className="font-[family-name:var(--font-body)] text-croc-dark font-bold text-sm bg-croc-pale px-3 py-1 rounded-full">
            Subtotal: Rp {(item.price * qty).toLocaleString('id-ID')}
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}