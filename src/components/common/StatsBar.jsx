import { motion } from 'framer-motion'
import { stats } from '../../data/stats'
import { useCountUp } from '../../hooks/useCountUp'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/motion'

function StatItem({ value, prefix, suffix }) {
  const { value: animated, ref } = useCountUp(value, 2200)
  return (
    <span ref={ref} className="font-display text-3xl font-extrabold text-gradient-gold sm:text-4xl">
      {prefix}
      {animated.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

export default function StatsBar() {
  return (
    <section className="relative z-20 -mt-10">
      <div className="container-px">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="glass-gold grid grid-cols-2 gap-6 rounded-3xl px-6 py-8 shadow-card sm:px-10 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp(0)} className="text-center">
              <StatItem value={s.value} prefix={s.prefix} suffix={s.suffix} />
              <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-white/60 sm:text-sm">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
