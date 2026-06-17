import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, Crown } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { fleet } from '../../data/fleet'
import { fadeUp, viewportOnce } from '../../utils/motion'

const perks = ['Unlimited KMs', 'Sanitized Car', '24/7 Support']
const categories = ['All', 'Hatchback', 'Sedan', 'SUV', 'MPV']

export default function Pricing() {
  const [selectedType, setSelectedType] = useState('All')

  const filteredFleet = selectedType === 'All'
    ? fleet
    : fleet.filter((car) => car.type === selectedType)

  return (
    <section id="pricing" className="section bg-ink-800">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="Transparent Pricing"
          title="Simple,"
          highlight="Honest Rates"
          subtitle="No hidden charges. Pick a car, pick your dates and drive away. Every plan includes unlimited kilometers."
        />

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedType(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border transition-all duration-300 ${
                selectedType === cat
                  ? 'bg-gold-gradient border-gold text-ink shadow-gold font-bold scale-105'
                  : 'bg-white/5 border-white/10 text-white/70 hover:border-gold/40 hover:text-gold'
              }`}
            >
              {cat === 'All' ? 'All Cars' : `${cat}s`}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredFleet.map((car) => {
              const featured = car.id === 'alto'
              return (
                <motion.div
                  key={car.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -8 }}
                  className={`relative flex flex-col rounded-3xl border p-7 transition-all duration-300 ${
                    featured
                      ? 'glass-gold border-gold/50 shadow-gold'
                      : 'border-white/10 bg-white/[0.03] hover:border-gold/40'
                  }`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold-gradient px-4 py-1 text-xs font-bold text-ink shadow-gold-sm">
                      <Crown className="h-3.5 w-3.5" /> Most Popular
                    </span>
                  )}
                  <h3 className="font-heading text-lg font-bold text-white">{car.name}</h3>
                  <p className="text-sm text-white/55">{car.type}</p>

                  <div className="mt-5 flex items-end gap-1">
                    <span className="font-display text-4xl font-extrabold text-gradient-gold">₹{car.price}</span>
                    <span className="pb-1 text-sm text-white/55">/ day</span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-white/70">
                    {perks.map((p) => (
                      <li key={p} className="flex items-center gap-2.5">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 ring-1 ring-gold/40">
                          <Check className="h-3 w-3 text-gold" />
                        </span>
                        {p}
                      </li>
                    ))}
                    <li className="flex items-center gap-2.5">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 ring-1 ring-gold/40">
                        <Check className="h-3 w-3 text-gold" />
                      </span>
                      {car.seats} Seater · {car.transmission}
                    </li>
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-7 w-full ${featured ? 'btn-gold' : 'btn-outline-gold'}`}
                  >
                    Book {car.name.split(' ')[1] || car.name} <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
