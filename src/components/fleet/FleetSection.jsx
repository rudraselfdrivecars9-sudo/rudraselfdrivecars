import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import FleetCard from './FleetCard'
import { fleet } from '../../data/fleet'
import { staggerContainer, viewportOnce } from '../../utils/motion'

const categories = ['All', 'Hatchback', 'Sedan', 'SUV', 'MPV']

export default function FleetSection() {
  const [selectedType, setSelectedType] = useState('All')

  const filteredFleet = selectedType === 'All'
    ? fleet
    : fleet.filter((car) => car.type === selectedType)

  return (
    <section id="fleet" className="section">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="container-px">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Choose Your"
          highlight="Premium Ride"
          subtitle="From budget-friendly hatchbacks to premium SUVs — every car is sanitized, well-maintained and ready for your next journey."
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
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredFleet.map((car) => (
              <motion.div
                key={car.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <FleetCard car={car} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
