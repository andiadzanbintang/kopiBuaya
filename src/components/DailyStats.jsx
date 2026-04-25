// src/components/DailyStats.jsx
import { motion } from 'framer-motion'

export default function DailyStats({ stats }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 gap-3"
    >
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-croc-lightest">
        <p className="font-[family-name:var(--font-body)] text-croc-green text-xs font-semibold uppercase tracking-wide">
          Orders Hari Ini
        </p>
        <motion.p
          key={stats.todayOrders}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          className="font-[family-name:var(--font-display)] text-3xl text-swamp mt-1"
        >
          {stats.todayOrders}
        </motion.p>
      </div>
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 text-center border border-croc-lightest">
        <p className="font-[family-name:var(--font-body)] text-croc-green text-xs font-semibold uppercase tracking-wide">
          Revenue Hari Ini
        </p>
        <motion.p
          key={stats.todayTotal}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          className="font-[family-name:var(--font-display)] text-2xl text-swamp mt-1"
        >
          Rp {(stats.todayTotal || 0).toLocaleString('id-ID')}
        </motion.p>
      </div>
    </motion.div>
  )
}