import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react'
import { BUSINESS } from '../../utils/constants'

export default function PriceCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-sm"
    >
      <div className="animate-float">
        <div className="glass-gold relative overflow-hidden rounded-3xl p-7 shadow-card">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />

          <span className="chip">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Limited Period Offer
          </span>

          <p className="mt-6 text-sm font-medium uppercase tracking-widest text-white/60">
            Cars Starting From
          </p>
          <div className="mt-1 flex items-end gap-2">
            <span className="font-display text-6xl font-extrabold leading-none text-gradient-gold">
              ₹{BUSINESS.startingPrice}
            </span>
            <span className="pb-1.5 text-lg font-semibold text-white/70">Only</span>
          </div>
          <p className="mt-1 text-sm text-white/60">per day · unlimited kilometers</p>

          <div className="my-6 gold-line" />

          <ul className="space-y-2.5 text-sm text-white/75">
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-gold" /> No hidden charges, transparent pricing
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-gold" /> Doorstep delivery available
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-gold" /> Instant booking confirmation
            </li>
          </ul>

          <a href="#fleet" className="btn-gold mt-7 w-full">
            Explore Fleet <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Floating mini badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 200 }}
        className="absolute -left-4 -top-4 hidden rotate-[-8deg] rounded-2xl bg-maroon px-4 py-2 text-center ring-1 ring-gold/40 shadow-gold sm:block"
      >
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">Save up to</p>
        <p className="font-display text-xl font-extrabold text-white">40%</p>
      </motion.div>
    </motion.div>
  )
}
