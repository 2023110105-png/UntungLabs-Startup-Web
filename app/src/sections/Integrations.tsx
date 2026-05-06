import { useEffect, useRef } from 'react';
import { Plug } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { integrationLogos } from '../components/IntegrationLogos';

gsap.registerPlugin(ScrollTrigger);

const integrations = [
  { name: 'Tokopedia', category: 'Marketplace' },
  { name: 'Shopee', category: 'Marketplace' },
  { name: 'Gojek', category: 'Delivery' },
  { name: 'Grab', category: 'Delivery' },
  { name: 'Xero', category: 'Accounting' },
  { name: 'Jurnal', category: 'Accounting' },
  { name: 'Shopify', category: 'E-Commerce' },
  { name: 'WooCommerce', category: 'E-Commerce' },
  { name: 'Slack', category: 'Communication' },
  { name: 'WhatsApp Business', category: 'Communication' },
  { name: 'Google Sheets', category: 'Productivity' },
  { name: 'Zapier', category: 'Automation' },
];

export default function Integrations() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
        Array.from(gridRef.current?.querySelectorAll('.integration-pill') || []),
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="integrations" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="animate-header inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 text-[#60a5fa] text-xs font-medium tracking-wide mb-6">
            <Plug size={14} />
            Works with your stack
          </div>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            Connect the tools you{' '}
            <span className="gradient-text">already use.</span>
          </h2>
          <p className="animate-header text-base text-[var(--text-secondary)] max-w-[560px] mx-auto leading-relaxed">
            We are building native integrations with the platforms Indonesian businesses rely on
            every day. More connectors shipping monthly.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {integrations.map((item, i) => {
            const Logo = integrationLogos[item.name];
            return (
              <div
                key={i}
                className="integration-pill card-surface p-6 text-center hover:border-[var(--border-hover)] transition-all duration-300 hover:-translate-y-1 flex flex-col items-center"
              >
                {Logo && (
                  <div className="w-10 h-10 mb-3 text-[var(--text-primary)] opacity-90">
                    <Logo className="w-full h-full" />
                  </div>
                )}
                <p className="text-sm font-medium text-[var(--text-primary)] mb-1">{item.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{item.category}</p>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[var(--text-muted)] mt-10">
          Missing an integration? Let us know — we prioritize based on early partner demand.
        </p>
      </div>
    </section>
  );
}
