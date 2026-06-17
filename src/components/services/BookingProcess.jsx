import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import { bookingProcess } from '../../data/process'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/motion'

export default function BookingProcess() {
  return (
    <section className="section">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="Book in"
          highlight="4 Easy Steps"
          subtitle="A hassle-free, quick booking process to get you on the road in no time."
        />

        <motion.div
          variants={staggerContainer(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* connecting line on desktop */}
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent lg:block" />

          {bookingProcess.map(({ step, icon: Icon, title, desc }) => (
            <motion.div key={step} variants={fadeUp(0)} className="relative text-center">
              <div className="relative mx-auto grid h-[72px] w-[72px] place-items-center">
                <span className="grid h-[72px] w-[72px] place-items-center rounded-2xl bg-maroon-gradient ring-1 ring-gold/30 shadow-gold-sm">
                  <Icon className="h-8 w-8 text-gold" />
                </span>
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-gold-gradient font-heading text-xs font-extrabold text-ink shadow-gold-sm">
                  {step}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
