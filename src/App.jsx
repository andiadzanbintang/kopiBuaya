// src/App.jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CrocodileAvatar from './components/CrocodileAvatar'
import SwampBubbles from './components/SwampBubbles'
import MenuCard from './components/MenuCard'
import OrderSummary from './components/OrderSummary'
import SuccessModal from './components/SuccessModal'
import DailyStats from './components/DailyStats'

const MENU = [
  { id: 1, name: 'Es Kopi Buaya', price: 18000 },
  { id: 2, name: 'Santapan Buaya', price: 18000 },
  { id: 3, name: 'Kudapan Buaya', price: 18000 },
  { id: 4, name: 'Bundling (1 Coffee + 1 Food)', price: 30000 },
]

const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL

function generateOrderId() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `BYA-${pad(now.getDate())}${pad(now.getMonth() + 1)}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
}

export default function App() {
  const [cart, setCart] = useState(MENU.map((item) => ({ ...item, qty: 0 })))
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [lastOrderId, setLastOrderId] = useState('')
  const [stats, setStats] = useState({ todayOrders: 0, todayTotal: 0 })
  const [cashier, setCashier] = useState(() => localStorage.getItem('cashier') || '')

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  // Fetch stats
const fetchStats = async () => {
  if (!SCRIPT_URL) return
  try {
    const res = await fetch(SCRIPT_URL)
    const data = await res.json()
    if (data.success) {
      setStats(data)
    }
  } catch (e) {
    console.log('Stats fetch skipped:', e)
  }
}

useEffect(() => {
  let ignore = false

  async function loadStats() {
    if (!SCRIPT_URL) return
    try {
      const res = await fetch(SCRIPT_URL)
      const data = await res.json()
      if (!ignore && data.success) {
        setStats(data)
      }
    } catch (e) {
      console.log('Stats fetch skipped:', e)
    }
  }

  loadStats()

  return () => { ignore = true }
}, [])

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
      )
    )
  }

  const handleSubmit = async () => {
    if (isSubmitting) return
    setIsSubmitting(true)

    const orderId = generateOrderId()
    const orderItems = cart.filter((c) => c.qty > 0)

    try {
      if (SCRIPT_URL) {
        await fetch(SCRIPT_URL, {
          method: 'POST',
          body: JSON.stringify({
            orderId,
            items: orderItems.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
            totalPrice,
            cashier: cashier || 'Staff',
          }),
        })
      }

      setLastOrderId(orderId)
      setShowSuccess(true)
      setCart(MENU.map((item) => ({ ...item, qty: 0 })))
      fetchStats()  // still works fine here — called from event handler, not effect
    } catch (err) {
      alert('Gagal submit order 😢 Coba lagi ya!')
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCashierChange = (name) => {
    setCashier(name)
    localStorage.setItem('cashier', name)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-croc-pale via-croc-cream to-croc-lightest font-[family-name:var(--font-body)] relative overflow-hidden">
      <SwampBubbles />

      <div className="relative z-10 max-w-lg mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 12 }}
          className="text-center mb-6"
        >
          <CrocodileAvatar mood={totalPrice > 0 ? 'excited' : 'happy'} size="xl" />
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-swamp mt-2">
            Kasir Buaya 🐊
          </h1>
          <p className="font-[family-name:var(--font-body)] text-croc-green mt-1 text-sm">
            Snap snap! Catat pesanan yuk~
          </p>
        </motion.header>

        {/* Cashier selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 justify-center mb-5"
        >
          {['Aku', 'Pacar'].map((name) => (
            <motion.button
              key={name}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleCashierChange(name)}
              className={`cursor-pointer px-5 py-2 rounded-full font-[family-name:var(--font-display)] text-sm transition-all ${
                cashier === name
                  ? 'bg-croc-green text-white shadow-lg'
                  : 'bg-white/70 text-croc-green border-2 border-croc-lightest hover:border-croc-light'
              }`}
            >
              {name === 'Aku' ? '🐊 Aku' : '💚 Pacar'}
            </motion.button>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-5"
        >
          <DailyStats stats={stats} />
        </motion.div>

        {/* Menu */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-[family-name:var(--font-display)] text-swamp text-lg mb-3 flex items-center gap-2">
            <span>📋</span> Menu
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cart.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.4 }}
              >
                <MenuCard
                  item={item}
                  qty={item.qty}
                  onAdd={() => updateQty(item.id, 1)}
                  onRemove={() => updateQty(item.id, -1)}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Order Summary */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6"
        >
          <OrderSummary
            cart={cart}
            totalPrice={totalPrice}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </motion.section>
      </div>

      {/* Floating total bar */}
      <AnimatePresence>
        {totalPrice > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 bg-swamp/95 backdrop-blur-md text-white py-3 px-6 flex items-center justify-between z-40"
          >
            <span className="font-[family-name:var(--font-body)] text-croc-lightest text-sm">
              {cart.filter((c) => c.qty > 0).reduce((s, c) => s + c.qty, 0)} item
            </span>
            <motion.span
              key={totalPrice}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="font-[family-name:var(--font-display)] text-xl text-gold-light"
            >
              Rp {totalPrice.toLocaleString('id-ID')}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <SuccessModal
        show={showSuccess}
        orderId={lastOrderId}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  )
}