import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, CheckCircle2, MessageCircle } from 'lucide-react'
import { fleet } from '../../data/fleet'
import { BUSINESS } from '../../utils/constants'

const inputBase =
  'w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-gold/60 focus:bg-white/[0.06]'

const labelBase = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60'

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const [sent, setSent] = useState(false)

  const onSubmit = (data) => {
    const msg = [
      '*New Booking Request — Rudra Self Drive Cars*',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Vehicle: ${data.vehicle}`,
      `Pickup: ${data.pickup}`,
      `Return: ${data.returnDate}`,
      data.message ? `Message: ${data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
    reset()
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-gold rounded-3xl p-7 shadow-card sm:p-8">
      <h3 className="font-heading text-xl font-bold text-white">Request a Booking</h3>
      <p className="mt-1 text-sm text-white/55">
        Fill in your details and we'll confirm availability instantly on WhatsApp.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelBase}>Full Name</label>
          <input
            className={inputBase}
            placeholder="Your name"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && <p className="mt-1 text-xs text-maroon-200">{errors.name.message}</p>}
        </div>

        <div>
          <label className={labelBase}>Phone Number</label>
          <input
            className={inputBase}
            placeholder="10-digit mobile"
            inputMode="numeric"
            {...register('phone', {
              required: 'Phone is required',
              pattern: { value: /^[0-9]{10}$/, message: 'Enter a valid 10-digit number' },
            })}
          />
          {errors.phone && <p className="mt-1 text-xs text-maroon-200">{errors.phone.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className={labelBase}>Select Vehicle</label>
          <select className={inputBase} defaultValue="" {...register('vehicle', { required: 'Please choose a vehicle' })}>
            <option value="" disabled>
              Choose a car
            </option>
            {fleet.map((c) => (
              <option key={c.id} value={`${c.name} (₹${c.price}/day)`} className="bg-ink text-white">
                {c.name} — ₹{c.price}/day
              </option>
            ))}
          </select>
          {errors.vehicle && <p className="mt-1 text-xs text-maroon-200">{errors.vehicle.message}</p>}
        </div>

        <div>
          <label className={labelBase}>Pickup Date</label>
          <input type="date" className={inputBase} {...register('pickup', { required: 'Pickup date required' })} />
          {errors.pickup && <p className="mt-1 text-xs text-maroon-200">{errors.pickup.message}</p>}
        </div>

        <div>
          <label className={labelBase}>Return Date</label>
          <input type="date" className={inputBase} {...register('returnDate', { required: 'Return date required' })} />
          {errors.returnDate && <p className="mt-1 text-xs text-maroon-200">{errors.returnDate.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className={labelBase}>Message (optional)</label>
          <textarea
            rows={3}
            className={`${inputBase} resize-none`}
            placeholder="Any special requirements?"
            {...register('message')}
          />
        </div>
      </div>

      <button type="submit" className="btn-gold mt-6 w-full">
        {sent ? (
          <>
            <CheckCircle2 className="h-5 w-5" /> Request Sent!
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> Send Booking Request
          </>
        )}
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-white/45">
        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" /> Opens WhatsApp with your details pre-filled
      </p>
    </form>
  )
}
