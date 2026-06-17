import { motion } from 'framer-motion'
import { Users, Gauge, Fuel, Briefcase, ArrowRight, Phone } from 'lucide-react'
import { fadeUp } from '../../utils/motion'
import { CALL_LINK } from '../../utils/constants'

const specIcon = 'h-4 w-4 text-gold'

export default function FleetCard({ car }) {
  return (
    <motion.article
      variants={fadeUp(0)}
      className="card-sheen group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-700 shadow-card transition-all duration-500 hover:border-gold/40 hover:shadow-gold"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={car.image}
          alt={`${car.name} self drive car for rent in Hyderabad`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-maroon/90 px-3 py-1 text-xs font-semibold text-gold ring-1 ring-gold/40 backdrop-blur-sm">
          {car.badge}
        </span>
        <span className="absolute right-4 top-4 rounded-full glass px-2.5 py-1 text-[11px] font-medium text-white/80">
          {car.type}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl font-bold text-white">{car.name}</h3>
            <p className="mt-1 text-sm text-white/55">{car.description}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/70">
          <span className="flex items-center gap-2"><Users className={specIcon} /> {car.seats} Seats</span>
          <span className="flex items-center gap-2"><Gauge className={specIcon} /> {car.transmission}</span>
          <span className="flex items-center gap-2"><Fuel className={specIcon} /> {car.fuel}</span>
          <span className="flex items-center gap-2"><Briefcase className={specIcon} /> {car.luggage} Bags</span>
        </div>

        <div className="my-5 gold-line" />

        <div className="mt-auto flex items-end justify-between">
          <div>
            <span className="font-display text-3xl font-extrabold text-gradient-gold">₹{car.price}</span>
            <span className="ml-1 text-sm text-white/55">/ day</span>
          </div>
          <div className="flex gap-2">
            <a
              href={CALL_LINK}
              aria-label={`Call to book ${car.name}`}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-gold !px-5 !py-2.5 text-sm">
              Book <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
