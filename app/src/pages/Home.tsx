import Navigation from '../sections/Navigation'
import Hero from '../sections/Hero'
import Positioning from '../sections/Positioning'
import ProductEcosystem from '../sections/ProductEcosystem'
import HowItWorks from '../sections/HowItWorks'
import Capabilities from '../sections/Capabilities'
import Vision from '../sections/Vision'
import Pricing from '../sections/Pricing'
import Team from '../sections/Team'
import Integrations from '../sections/Integrations'
import SocialProof from '../sections/SocialProof'
import CTA from '../sections/CTA'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <main className="bg-[var(--canvas)] min-h-screen">
      <Navigation />
      <Hero />
      <Positioning />
      <ProductEcosystem />
      <HowItWorks />
      <Capabilities />
      <Vision />
      <Pricing />
      <Team />
      <Integrations />
      <SocialProof />
      <CTA />
      <Footer />
    </main>
  )
}
