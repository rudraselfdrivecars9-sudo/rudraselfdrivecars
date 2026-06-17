import { Crown } from 'lucide-react'

export default function Logo({ compact = false }) {
  return (
    <a href="#home" className="group flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-maroon-gradient ring-1 ring-gold/40 shadow-gold-sm">
        <span className="absolute inset-0 rounded-xl bg-gold-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-20" />
        <Crown className="h-5 w-5 text-gold" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-extrabold tracking-wide text-gradient-gold">
          RUDRA
        </span>
        {!compact && (
          <span className="block text-[10px] font-semibold uppercase tracking-[0.32em] text-white/70">
            Self Drive Cars
          </span>
        )}
      </span>
    </a>
  )
}
