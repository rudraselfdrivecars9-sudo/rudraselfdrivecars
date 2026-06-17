import { AnimatePresence, motion } from 'framer-motion'
import { Phone, MessageCircle, CalendarCheck, ArrowUp } from 'lucide-react'
import { CALL_LINK, WHATSAPP_LINK } from '../../utils/constants'
import { useScrolled } from '../../hooks/useScrolled'

export default function FloatingButtons() {
  const show = useScrolled(400)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <>
      {/* Sticky action stack (bottom-right) */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="group grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-110"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
        <a
          href={CALL_LINK}
          aria-label="Call now"
          className="grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-ink shadow-gold animate-pulseRing transition-transform hover:scale-110"
        >
          <Phone className="h-6 w-6" />
        </a>
        <a
          href="#contact"
          aria-label="Book now"
          className="hidden h-14 w-14 place-items-center rounded-full bg-maroon text-gold ring-1 ring-gold/40 shadow-glass transition-transform hover:scale-110 sm:grid"
        >
          <CalendarCheck className="h-6 w-6" />
        </a>
      </div>

      {/* Scroll to top (bottom-left) */}
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={scrollTop}
            aria-label="Scroll to top"
            className="fixed bottom-5 left-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-ink/80 text-gold backdrop-blur-md transition-colors hover:bg-gold hover:text-ink sm:bottom-6 sm:left-6"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile sticky CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-stretch border-t border-gold/20 bg-ink/95 backdrop-blur-xl sm:hidden">
        <a href={CALL_LINK} className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-semibold text-gold">
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border-x border-white/10 py-3.5 text-sm font-semibold text-[#25D366]"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <a href="#contact" className="flex flex-1 items-center justify-center gap-2 bg-gold-gradient py-3.5 text-sm font-bold text-ink">
          <CalendarCheck className="h-4 w-4" /> Book
        </a>
      </div>
    </>
  )
}
