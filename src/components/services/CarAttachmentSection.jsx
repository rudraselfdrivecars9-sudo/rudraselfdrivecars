import { motion } from 'framer-motion'
import { Car, Landmark, ShieldCheck, KeyRound, Smartphone, PenTool, CheckCircle } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'
import { ATTACHMENT_WHATSAPP_LINK, BUSINESS } from '../../utils/constants'

const reasons = [
  'Attractive Monthly Earnings',
  'Professional Fleet Management',
  'Transparent Agreements',
  'GPS Tracking & Vehicle Monitoring',
  'Regular Customer Verification',
  'Timely Payment Settlements',
  'Reduced Vehicle Downtime',
  'Dedicated Support Team',
]

const ownerBenefits = [
  'Damage Safety',
  'Flexible attachment plans',
  'Vehicle safety monitoring',
  'Easy documentation process',
  'Professional customer handling',
  'Long-term business partnership',
]

const eligibility = [
  'Vehicle must be in good condition.',
  'Valid Registration Certificate (RC).',
  'Comprehensive Insurance.',
  'Pollution Under Control (PUC) Certificate.',
  'Fitness Certificate (where applicable).',
  'Active GPS Tracking System.',
  'All vehicle documents must be up to date.',
]

const onboardingSteps = [
  'Submit your vehicle details.',
  'Complete document verification.',
  'Sign the attachment agreement.',
  'Install GPS tracking.',
  'Start earning from your vehicle.',
]

export default function CarAttachmentSection() {
  return (
    <section id="attachment" className="section bg-ink relative overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-maroon/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

      <div className="container-px relative">
        <SectionHeading
          eyebrow="Onboarding Program"
          title="Attach Your Car"
          highlight="& Earn with Rudra"
          subtitle="Turn your idle vehicle into a steady source of income. We provide a professional platform to maximize your earnings safely."
        />

        {/* Introduction */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 max-w-3xl mx-auto text-center"
        >
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            Turn your idle vehicle into a steady source of income by attaching it with Rudra Self Drive Cars. We provide a professional platform that helps car owners maximize vehicle utilization while ensuring transparent operations and timely payments.
          </p>
        </motion.div>

        {/* Why Attach & Benefits Grid */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          {/* Why Attach */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 backdrop-blur-xl">
            <h3 className="font-heading text-lg font-bold text-gradient-gold mb-6 flex items-center gap-2">
              <Landmark className="h-5 w-5 text-gold" /> Why Attach Your Car With Us?
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-white/80 font-medium leading-tight">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Owner Benefits */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 backdrop-blur-xl">
            <h3 className="font-heading text-lg font-bold text-gradient-gold mb-6 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-gold" /> Owner Benefits
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ownerBenefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-gold font-bold shrink-0">✔</span>
                  <span className="text-sm text-white/80 font-medium leading-tight">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Eligibility & How It Works Grid */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-8 grid gap-8 md:grid-cols-12"
        >
          {/* Eligibility */}
          <div className="md:col-span-7 rounded-3xl border border-white/10 bg-white/[0.02] p-7 sm:p-9 backdrop-blur-xl">
            <h3 className="font-heading text-lg font-bold text-white mb-6 flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-gold" /> Eligibility Requirements
            </h3>
            <ul className="space-y-3.5">
              {eligibility.map((el, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold shrink-0 mt-2" />
                  <span className="text-sm text-white/75 leading-relaxed">{el}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* How It Works */}
          <div className="md:col-span-5 rounded-3xl border border-gold/20 bg-maroon-900/10 p-7 sm:p-9 backdrop-blur-xl flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-lg font-bold text-gradient-gold mb-6 flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-gold" /> How It Works
              </h3>
              <div className="relative border-l border-gold/30 ml-3 pl-5 space-y-5">
                {onboardingSteps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[29px] top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-ink ring-2 ring-ink">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-white/85 font-semibold leading-tight">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          variants={fadeUp(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="glass-gold mt-12 rounded-3xl p-8 sm:p-10 border border-gold/30 relative overflow-hidden shadow-gold text-center max-w-4xl mx-auto"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
            <Car className="h-56 w-56 text-gold" />
          </div>
          <div className="relative z-10">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Grow Your Income with Your Vehicle
            </h3>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
              Join the Rudra Self Drive Cars Car Attachment Program and enjoy a hassle-free way to generate regular income while we help manage your vehicle rentals professionally.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={ATTACHMENT_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-4 px-8 font-bold text-sm"
              >
                Attach Your Car Today
              </a>
              <p className="text-xs text-white/50">
                Or Call Attachment Helpline: <span className="text-gold font-bold">{BUSINESS.attachmentPhone}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
