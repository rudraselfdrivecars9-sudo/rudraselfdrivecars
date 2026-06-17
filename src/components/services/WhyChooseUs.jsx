import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import { whyChooseUs } from '../../data/whyChooseUs'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/motion'

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-ink-800">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-maroon/20 blur-3xl" />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Rudra"
          highlight="Advantage"
          subtitle="Eight reasons our customers keep coming back for their self-drive journeys."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyChooseUs.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={fadeUp(0)}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition-colors duration-300 hover:border-gold/40 hover:bg-white/[0.05]"
            >
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold/10 ring-1 ring-gold/30 transition-all duration-300 group-hover:bg-gold/20 group-hover:animate-goldGlow">
                <Icon className="h-6 w-6 text-gold" />
              </span>
              <h3 className="mt-4 font-heading text-base font-bold text-white">{title}</h3>
              <p className="mt-1.5 text-sm text-white/55">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
