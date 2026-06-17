import { motion } from 'framer-motion'
import { FileText, Award, Calendar, ChevronRight, FileCheck2, UserCheck, Key, MapPin } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'

const steps = [
  'Select your preferred vehicle from our available fleet.',
  'Choose your pickup date, time, and rental duration.',
  'Submit the required documents for verification.',
  'Confirm your booking and complete the payment process.',
  'Pick up the vehicle and enjoy your journey.',
]

const documents = [
  { title: 'Valid Driving License', desc: 'Active DL with no pending suspensions.' },
  { title: 'Government-issued Photo ID', desc: 'Aadhaar Card, Passport, Voter ID, etc.' },
  { title: 'Security Deposit', desc: 'BIKE + ORIGINAL RC required.', highlight: true },
]

const benefits = [
  'Instant Booking Confirmation',
  'Well-Maintained Vehicles',
  'Transparent Pricing',
  'Flexible Rental Periods',
  '24/7 Customer Assistance',
  'Easy Pickup & Return Process',
]

const locations = [
  'UPPAL-MEDIPALLY',
  'NAGOLE',
  'KOTHAPET',
  'LB NAGAR',
  'MEERPET',
  'NARAPALLY',
  'POCHARAM',
  'GHATKESAR',
  'ECIL',
  'STADIUM',
]

export default function BookingInfo() {
  return (
    <section id="booking-info" className="section bg-ink-800 relative">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      
      <div className="container-px relative">
        <SectionHeading
          eyebrow="Smooth Process"
          title="Booking"
          highlight="Information"
          subtitle="Everything you need to know about reserving your self-drive ride with Rudra."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-8 lg:grid-cols-12"
        >
          {/* Left: Stepper (How to book) */}
          <motion.div variants={fadeUp(0)} className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 backdrop-blur-xl">
              <h3 className="font-heading text-lg font-bold text-white mb-6">
                How to Book: Quick & Easy Steps
              </h3>
              <div className="relative border-l border-gold/30 ml-4 pl-6 space-y-8">
                {steps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gold font-heading text-xs font-bold text-ink ring-4 ring-ink-800">
                      {idx + 1}
                    </span>
                    <p className="text-sm font-medium text-white/80 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Center: Required Documents */}
          <motion.div variants={fadeUp(0.1)} className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 backdrop-blur-xl flex flex-col h-full">
              <h3 className="font-heading text-lg font-bold text-white mb-6 flex items-center gap-2">
                <FileText className="h-5 w-5 text-gold" /> Required Documents
              </h3>
              
              <div className="space-y-4 flex-1">
                {documents.map((doc, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl p-4 border transition-colors ${
                      doc.highlight
                        ? 'bg-maroon-900/40 border-gold/45 shadow-gold-sm'
                        : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-gold shrink-0" />
                      <h4 className={`text-sm font-bold ${doc.highlight ? 'text-gradient-gold' : 'text-white'}`}>
                        {doc.title}
                      </h4>
                    </div>
                    <p className="mt-1 text-xs text-white/60 leading-relaxed ml-4">
                      {doc.desc}
                    </p>
                    {doc.highlight && (
                      <span className="inline-block mt-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gold/25 text-gold-100">
                        Must Submit
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Booking Benefits */}
          <motion.div variants={fadeUp(0.2)} className="lg:col-span-3">
            <div className="glass-gold rounded-3xl p-7 sm:p-9 border border-gold/25 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-lg font-bold text-gradient-gold mb-6 flex items-center gap-2">
                  <Award className="h-5 w-5 text-gold" /> Booking Benefits
                </h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <ChevronRight className="h-4 w-4 text-gold shrink-0" />
                      <span className="text-sm font-medium text-white/80">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <a href="#contact" className="btn-gold mt-8 w-full text-center py-3">
                Book a Car Now
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Booking Locations Grid */}
        <motion.div
          variants={fadeUp(0.25)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 backdrop-blur-xl"
        >
          <h3 className="font-heading text-lg font-bold text-gradient-gold mb-6 text-center sm:text-left flex items-center gap-2">
            <MapPin className="h-5 w-5 text-gold animate-bounce" /> Our Booking Locations in Hyderabad
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {locations.map((loc) => (
              <div
                key={loc}
                className="flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-gold/45 hover:bg-gold/5 transition-all duration-300"
              >
                <span className="h-2 w-2 rounded-full bg-gold shrink-0" />
                <span className="text-xs sm:text-xs font-bold text-white/90 uppercase tracking-wider">
                  {loc}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
