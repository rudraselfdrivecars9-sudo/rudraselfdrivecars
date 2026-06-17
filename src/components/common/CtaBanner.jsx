import { motion } from 'framer-motion'
import { Phone, MessageCircle } from 'lucide-react'
import { BUSINESS, CALL_LINK, WHATSAPP_LINK } from '../../utils/constants'
import { fadeUp, viewportOnce } from '../../utils/motion'

export default function CtaBanner() {
  return (
    <section className="relative py-16">
      <div className="container-px">
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-maroon-gradient px-7 py-12 text-center shadow-card sm:px-12 sm:py-14"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.25),transparent_60%)]" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />

          <div className="relative">
            <p className="chip mx-auto">Ready to ride?</p>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {BUSINESS.tagline}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/75">
              Book your premium self-drive car today and enjoy unlimited kilometers from just
              <span className="font-bold text-gold"> ₹{BUSINESS.startingPrice}/day.</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={CALL_LINK} className="btn-gold">
                <Phone className="h-5 w-5" /> Call {BUSINESS.phone}
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <MessageCircle className="h-5 w-5" /> WhatsApp Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
