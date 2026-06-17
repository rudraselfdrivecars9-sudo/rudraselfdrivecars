import logoImg from '../../assets/logos/logo.jpg'

export default function Logo({ compact = false }) {
  return (
    <a href="#home" className="group flex items-center gap-3">
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-maroon-gradient ring-1 ring-gold/40 shadow-gold-sm">
        <span className="absolute inset-0 rounded-xl bg-gold-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-20 z-10" />
        <img
          src={logoImg}
          alt="Rudra Self Drive Logo"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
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
