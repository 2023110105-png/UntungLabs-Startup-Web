import Navigation from '../sections/Navigation'
import Hero from '../sections/Hero'
import Positioning from '../sections/Positioning'
import ProductEcosystem from '../sections/ProductEcosystem'
import HowItWorks from '../sections/HowItWorks'
import Capabilities from '../sections/Capabilities'
import Vision from '../sections/Vision'
import SocialProof from '../sections/SocialProof'
import CTA from '../sections/CTA'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <main className="bg-[#0a0a0f] min-h-screen">
      <Navigation />
      <Hero />
      <Positioning />
      <ProductEcosystem />
      <HowItWorks />
      <Capabilities />
      <Vision />
      <SocialProof />
      <CTA />
      <Footer />
    </main>
  )
}
