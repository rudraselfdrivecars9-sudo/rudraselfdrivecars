import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/motion'

export default function SectionHeading({ eyebrow, title, highlight, subtitle, center = true }) {
  return (
    <motion.div
      variants={fadeUp(0)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <span className="chip mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-white/65">{subtitle}</p>}
      <div className={`mt-6 ${center ? 'mx-auto' : ''} h-px w-24 bg-gradient-to-r from-gold/0 via-gold to-gold/0`} />
    </motion.div>
  )
}
