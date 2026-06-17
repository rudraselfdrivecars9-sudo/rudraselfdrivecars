import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { BUSINESS, NAV_LINKS, CALL_LINK, WHATSAPP_LINK } from '../../utils/constants'

export default function Footer() {
  const { address } = BUSINESS
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink-800 pb-24 pt-16 sm:pb-12">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-px relative">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Premium self-drive cars in Hyderabad at affordable prices. Drive More, Pay Less, Live More!
            </p>
            <p className="mt-4 font-display text-lg font-bold text-gradient-gold">
              Cars from ₹{BUSINESS.startingPrice} / Day
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-widest text-gold">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/65 transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-widest text-gold">
              Get in Touch
            </h4>
            <ul className="space-y-3.5 text-sm text-white/65">
              <li>
                <a href={CALL_LINK} className="flex items-center gap-3 transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 text-gold" /> {BUSINESS.phone}
                </a>
              </li>
              {BUSINESS.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="flex items-start gap-3 break-all transition-colors hover:text-gold">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {e}
                  </a>
                </li>
              ))}
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-gold">
                  <MessageCircle className="h-4 w-4 text-gold" /> WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-widest text-gold">
              Visit Us
            </h4>
            <address className="flex items-start gap-3 text-sm not-italic leading-relaxed text-white/65">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {address.line1}, {address.line2},<br />
                {address.area}, {address.city} – {address.pincode}
                <br />
                {address.state}, {address.country}
              </span>
            </address>
          </div>
        </div>

        <div className="mt-12 gold-line" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/45 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>Self Drive Car Rental · Medipally, Hyderabad</p>
        </div>
      </div>
    </footer>
  )
}
