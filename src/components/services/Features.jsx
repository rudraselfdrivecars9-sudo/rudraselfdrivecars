import { motion } from 'framer-motion'
import { features } from '../../data/features'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/motion'

export default function Features() {
  return (
    <section className="relative -mt-2 pb-4">
      <div className="container-px">
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-3"
        >
          {features.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeUp(0)}
              whileHover={{ y: -8 }}
              className="card-sheen group relative overflow-hidden rounded-3xl border border-white/10 bg-glass-card p-8 backdrop-blur-xl transition-colors duration-300 hover:border-gold/40"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-maroon-gradient ring-1 ring-gold/30 shadow-gold-sm transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-7 w-7 text-gold" />
              </span>
              <h3 className="mt-6 font-heading text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
