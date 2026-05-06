import { useEffect, useRef } from 'react';
import { Check, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    name: 'Starter',
    description: 'For single-location businesses testing the waters.',
    price: 'Free',
    period: 'during beta',
    features: [
      '1 outlet / location',
      'Basic POS & inventory',
      'Email support',
      'Standard reporting',
      'Community access',
    ],
    cta: 'Join Waitlist',
    highlight: false,
    accent: '#52525b',
  },
  {
    name: 'Growth',
    description: 'For multi-outlet operators ready to scale.',
    price: 'Free',
    period: 'during beta',
    features: [
      'Up to 5 outlets',
      'Multi-outlet inventory sync',
      'Promo engine & discounts',
      'Priority support',
      'Advanced dashboards',
      'Offline-first mode',
    ],
    cta: 'Join Waitlist',
    highlight: true,
    accent: '#7c3aed',
  },
  {
    name: 'Enterprise',
    description: 'For chains and franchises with custom needs.',
    price: 'Custom',
    period: 'contact us',
    features: [
      'Unlimited outlets',
      'White-label options',
      'Custom integrations',
      'Dedicated account manager',
      'SLA & uptime guarantee',
      'On-premise deployment',
    ],
    cta: 'Talk to Sales',
    highlight: false,
    accent: '#2563eb',
  },
];

export default function Pricing() {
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
        Array.from(cardsRef.current?.querySelectorAll('.pricing-card') || []),
        { opacity: 0, y: 50, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToCTA = () => {
    const el = document.getElementById('cta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="pricing" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="animate-header inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/20 text-[#a78bfa] text-xs font-medium tracking-wide mb-6">
            <Sparkles size={14} />
            Pricing coming soon
          </div>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            Free during beta.{' '}
            <span className="gradient-text">Fair pricing after.</span>
          </h2>
          <p className="animate-header text-base text-[var(--text-secondary)] max-w-[560px] mx-auto leading-relaxed">
            We are not guessing at price points. Early partners shape the tiers. Join now and
            lock in founding-member rates when we launch commercially.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`pricing-card relative card-surface p-8 flex flex-col transition-all duration-500 hover:-translate-y-1 ${
                tier.highlight
                  ? 'border-[#7c3aed]/30 shadow-[0_0_40px_rgba(124,58,237,0.08)]'
                  : ''
              }`}
            >
              {tier.highlight && (
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${tier.accent}, transparent)`,
                  }}
                />
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">{tier.name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{tier.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-[var(--text-primary)]">{tier.price}</span>
                <span className="text-sm text-[var(--text-muted)] ml-2">{tier.period}</span>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-grow">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <Check
                      size={16}
                      className="shrink-0 mt-0.5"
                      style={{ color: tier.accent }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToCTA}
                className={`w-full py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                  tier.highlight
                    ? 'bg-[#7c3aed] text-white hover:bg-[#8b5cf6]'
                    : 'border border-[var(--border-hover)] text-[var(--text-primary)] hover:border-[var(--border-hover-strong)]'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[var(--text-muted)] mt-10">
          No credit card required for beta access. Pricing will be announced publicly before
          any charges begin.
        </p>
      </div>
    </section>
  );
}
