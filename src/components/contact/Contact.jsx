import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Navigation } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import ContactForm from './ContactForm'
import { BUSINESS, CALL_LINK } from '../../utils/constants'
import { slideInLeft, slideInRight, viewportOnce } from '../../utils/motion'

export default function Contact() {
  const { address } = BUSINESS
  return (
    <section id="contact" className="section bg-ink-800">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Book Your"
          highlight="Self Drive Car"
          subtitle="Reach out anytime — we're available 24/7 to get you on the road."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Left: info + map */}
          <motion.div
            variants={slideInLeft(0)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="space-y-5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={CALL_LINK} className="glass flex items-start gap-4 rounded-2xl p-5 transition-colors hover:border-gold/40">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/50">Call Us</span>
                  <span className="block font-heading text-base font-semibold text-white">{BUSINESS.phone}</span>
                </span>
              </a>

              <div className="glass flex items-start gap-4 rounded-2xl p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                  <Clock className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/50">Open Hours</span>
                  <span className="block font-heading text-base font-semibold text-white">24 / 7 Available</span>
                </span>
              </div>

              <div className="glass flex items-start gap-4 rounded-2xl p-5 sm:col-span-2">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-white/50">Email Us</span>
                  {BUSINESS.emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="block break-all text-sm font-medium text-white transition-colors hover:text-gold">
                      {e}
                    </a>
                  ))}
                </span>
              </div>

              <div className="glass flex items-start gap-4 rounded-2xl p-5 sm:col-span-2">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/50">Visit Us</span>
                  <span className="block text-sm font-medium leading-relaxed text-white">
                    {address.line1}, {address.line2}, {address.area}, {address.city} – {address.pincode}, {address.state}
                  </span>
                  <a
                    href={BUSINESS.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                  >
                    <Navigation className="h-3.5 w-3.5" /> Get Directions
                  </a>
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Rudra Self Drive Cars location"
                src={BUSINESS.mapsEmbed}
                width="100%"
                height="280"
                style={{ border: 0, filter: 'grayscale(0.3) invert(0.92) contrast(0.9)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div variants={slideInRight(0)} initial="hidden" whileInView="show" viewport={viewportOnce}>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
