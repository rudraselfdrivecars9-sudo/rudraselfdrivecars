import { motion } from 'framer-motion'
import { Phone, MessageCircle, CalendarCheck, Check, Star } from 'lucide-react'
import { BUSINESS, CALL_LINK, WHATSAPP_LINK } from '../../utils/constants'
import { fadeUp, staggerContainer } from '../../utils/motion'
import PriceCard from './PriceCard'

const badges = ['Unlimited KMs', 'Clean & Sanitized Cars', '24/7 Customer Support']

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury car on a highway at night"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,55,0.18),transparent_55%)]" />
      </div>

      {/* Decorative glows */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-maroon/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-px relative flex min-h-[100svh] items-center pb-28 pt-28 sm:pb-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12">
          {/* Left: copy */}
          <motion.div
            variants={staggerContainer(0.14, 0.2)}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp(0)} className="chip mb-5">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              Hyderabad's Premium Self Drive Cars
            </motion.div>

            <motion.h1
              variants={fadeUp(0.05)}
              className="font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
            >
              Drive More, <span className="text-gradient-gold">Pay Less,</span> Live More!
            </motion.h1>

            <motion.p
              variants={fadeUp(0.1)}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Premium self-drive cars available at affordable prices. Unlimited kilometers,
              sanitized vehicles and round-the-clock support across Hyderabad.
            </motion.p>

            <motion.div variants={fadeUp(0.15)} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn-gold">
                <CalendarCheck className="h-5 w-5" /> Book Now
              </a>
              <a href={CALL_LINK} className="btn-ghost">
                <Phone className="h-5 w-5" /> Call Now
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
                <MessageCircle className="h-5 w-5" /> WhatsApp
              </a>
            </motion.div>

            <motion.ul variants={fadeUp(0.2)} className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {badges.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm font-medium text-white/80">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 ring-1 ring-gold/40">
                    <Check className="h-3 w-3 text-gold" />
                  </span>
                  {b}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right: floating price card */}
          <div className="lg:col-span-5">
            <PriceCard />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-gold"
          />
        </div>
      </div>
    </section>
  )
}
