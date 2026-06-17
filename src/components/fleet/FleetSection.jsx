import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import FleetCard from './FleetCard'
import { fleet } from '../../data/fleet'
import { staggerContainer, viewportOnce } from '../../utils/motion'

export default function FleetSection() {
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

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {fleet.map((car) => (
            <FleetCard key={car.id} car={car} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
