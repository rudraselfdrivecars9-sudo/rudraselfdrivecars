import { motion } from 'framer-motion'
import { ShieldCheck, Compass, HeartHandshake, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

const highlights = [
  '24/7 Roadside Assistance',
  'Unlimited Kilometers',
  'Zero Security Deposit',
  'View Original Car Photos Before Booking',
  'Self-Drive Cars Starting at ₹1,776/Day',
  'Lowest Price Guarantee',
  'Book Instantly with Just 10% Advance Payment',
]

export default function AboutUs() {
  return (
    <section id="about" className="section bg-ink relative">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-maroon/20 blur-3xl" />
      
      <div className="container-px relative">
        <SectionHeading
          eyebrow="Who We Are"
          title="About"
          highlight="Rudra Self Drive Cars"
          subtitle="Your trusted self-drive partner in Hyderabad, offering freedom on wheels with zero compromises."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-12 lg:grid-cols-12 items-center"
        >
          {/* Left: Description */}
          <motion.div variants={fadeUp(0)} className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Rudra Self Drive Cars is a trusted self-drive car rental service dedicated to providing safe, reliable, and affordable vehicles for all your travel needs. Whether you're planning a business trip, family vacation, weekend getaway, or daily commute, we offer a wide range of well-maintained cars to ensure a comfortable and hassle-free driving experience.
            </p>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Our mission is to give customers the freedom to travel at their own pace with transparent pricing, flexible rental options, and exceptional customer support. At Rudra Self Drive Cars, customer satisfaction, vehicle safety, and convenience are our top priorities.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8 pt-4 border-t border-gold/15">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/30 shrink-0">
                  <Compass className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Flexible Travel</h4>
                  <p className="text-xs text-white/50">Travel at your pace</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/30 shrink-0">
                  <HeartHandshake className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Customer First</h4>
                  <p className="text-xs text-white/50">Support available 24/7</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Checklist Card */}
          <motion.div variants={fadeUp(0.1)} className="lg:col-span-5">
            <div className="glass-gold rounded-3xl p-7 sm:p-9 border border-gold/25 relative overflow-hidden shadow-gold-sm">
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gold/10 blur-2xl" />
              
              <h3 className="font-display text-xl font-bold text-gradient-gold mb-6 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-gold" /> Why Choose Us
              </h3>
              
              <ul className="space-y-4">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 ring-1 ring-gold/40 mt-0.5 shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                    </span>
                    <span className="text-sm font-medium text-white/85 leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
