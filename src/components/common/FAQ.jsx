import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { faqs } from '../../data/faq'
import { WHATSAPP_LINK } from '../../utils/constants'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section">
      <div className="container-px">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions?"
          highlight="Answered"
          subtitle="Everything you need to know before you book your self-drive car."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto mt-12 max-w-3xl space-y-4"
        >
          {faqs.map((item, i) => {
            const active = open === i
            return (
              <motion.div
                key={item.q}
                variants={fadeUp(0)}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  active ? 'border-gold/40 bg-white/[0.04]' : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-base font-semibold text-white">{item.q}</span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-transform duration-300 ${
                      active ? 'rotate-45 bg-gold/20' : ''
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-white/65">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="mt-10 text-center">
          <p className="text-sm text-white/55">Still have questions?</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-outline-gold mt-3">
            <MessageCircle className="h-4 w-4" /> Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
