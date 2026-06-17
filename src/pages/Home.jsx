import Hero from '../components/hero/Hero'
import StatsBar from '../components/common/StatsBar'
import Features from '../components/services/Features'
import AboutUs from '../components/common/AboutUs'
import BookingInfo from '../components/services/BookingInfo'
import FleetSection from '../components/fleet/FleetSection'
import BookingProcess from '../components/services/BookingProcess'
import Pricing from '../components/pricing/Pricing'
import WhyChooseUs from '../components/services/WhyChooseUs'
import CarAttachmentSection from '../components/services/CarAttachmentSection'
import Gallery from '../components/gallery/Gallery'
import Testimonials from '../components/testimonials/Testimonials'
import CtaBanner from '../components/common/CtaBanner'
import FAQ from '../components/common/FAQ'
import Contact from '../components/contact/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Features />
      <AboutUs />
      <BookingInfo />
      <FleetSection />
      <BookingProcess />
      {/* <Pricing /> */}
      <WhyChooseUs />
      <CarAttachmentSection />
      {/* <Gallery /> */}
      <Testimonials />
      <CtaBanner />
      <FAQ />
      <Contact />
    </>
  )
}
