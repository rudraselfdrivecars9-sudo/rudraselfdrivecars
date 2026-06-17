import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Star, Quote } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { testimonials } from '../../data/testimonials'
import 'swiper/css'
import 'swiper/css/pagination'

export default function Testimonials() {
  return (
    <section className="section bg-ink-800">
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-maroon/25 blur-3xl" />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by"
          highlight="Our Drivers"
          subtitle="Real stories from customers who chose Rudra for their journeys across Hyderabad and beyond."
        />

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <figure className="glass relative flex h-full flex-col rounded-3xl p-7">
                  <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/15" />
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/75">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-maroon-gradient font-heading text-sm font-bold text-gold ring-1 ring-gold/30">
                      {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </span>
                    <span>
                      <span className="block font-heading text-sm font-bold text-white">{t.name}</span>
                      <span className="block text-xs text-white/50">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
