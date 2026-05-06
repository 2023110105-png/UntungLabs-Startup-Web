import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Store, BarChart3, ShoppingBag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    icon: Store,
    name: 'untungPOS',
    tagline: 'Point-of-sale reinvented',
    description: 'Built for retail and F&B. Handles complex promotions, multi-outlet inventory, and real-time sales tracking without the enterprise price tag.',
    features: ['Multi-outlet sync', 'Offline-first mode', 'Promo engine', 'Kitchen display integration'],
    color: '#7c3aed',
  },
  {
    icon: BarChart3,
    name: 'untungINSIGHT',
    tagline: 'Analytics that actually answer questions',
    description: 'Connect your data sources and get automated dashboards that surface what matters — no SQL required.',
    features: ['Auto-reporting', 'Custom alerts', 'Cross-platform connectors', 'Predictive forecasting'],
    color: '#2563eb',
  },
  {
    icon: ShoppingBag,
    name: 'untungCOMMERCE',
    tagline: 'Sell everywhere from one place',
    description: 'Unified inventory and order management across online storefronts, marketplaces, and in-person channels.',
    features: ['Channel sync', 'Smart routing', 'Customer 360 view', 'Automated fulfillment rules'],
    color: '#16a34a',
  },
];

export default function ProductEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(sectionRef.current?.querySelectorAll('.animate-header') || []),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        Array.from(cardsRef.current?.querySelectorAll('.product-card') || []),
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="products" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="animate-header text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mb-4">
            Our Products
          </p>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            One ecosystem. Three operational pillars.
          </h2>
          <p className="animate-header text-base text-[var(--text-secondary)] max-w-[560px] mx-auto leading-relaxed">
            Each product is a standalone solution. Together, they form the operating system for a modern business.
          </p>
        </div>

        {/* Product Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <div
              key={i}
              className="product-card group relative card-surface p-8 min-h-[480px] flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] overflow-hidden"
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${product.color}14, transparent 70%)`,
                }}
              />

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${product.color}15` }}
                >
                  <product.icon size={24} style={{ color: product.color }} />
                </div>

                {/* Name & Tagline */}
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">{product.name}</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-4">{product.tagline}</p>

                {/* Description */}
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">{product.description}</p>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 mb-8 flex-grow">
                  {product.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 size={16} className="text-[#10b981] shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <button className="flex items-center gap-2 text-sm font-medium tracking-wide group/link" style={{ color: product.color }}>
                  Learn more
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
