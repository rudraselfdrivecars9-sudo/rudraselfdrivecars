import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { gallery } from '../../data/gallery'
import { staggerContainer, scaleIn, viewportOnce } from '../../utils/motion'

// Bento-style spans for a premium grid rhythm
const spans = [
  'sm:col-span-2 sm:row-span-2',
  'sm:col-span-1',
  'sm:col-span-1',
  'sm:col-span-1',
  'sm:col-span-1',
  'sm:col-span-2',
]

export default function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container-px">
        <SectionHeading
          eyebrow="Fleet Gallery"
          title="Our Cars in"
          highlight="Full Glory"
          subtitle="A closer look at the premium vehicles that make every drive memorable."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4 sm:auto-rows-[200px]"
        >
          {gallery.map((item, i) => (
            <motion.figure
              key={item.name}
              variants={scaleIn(0)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${spans[i % spans.length]}`}
            >
              <img
                src={item.image}
                alt={`${item.name} - Rudra Self Drive Cars Hyderabad`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <span className="font-heading text-base font-bold text-white">{item.name}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/20 text-gold opacity-0 ring-1 ring-gold/40 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
