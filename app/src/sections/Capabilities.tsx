import { useEffect, useRef } from 'react';
import { Code2, Database, Workflow, Palette, Map, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    icon: Code2,
    title: 'Product Engineering',
    description: 'Full-stack development with architecture built for scale. From concept to production-ready systems.',
    span: 'md:col-span-2',
    tall: false,
    wide: true,
  },
  {
    icon: Database,
    title: 'Data Infrastructure',
    description: 'Pipeline design, warehouse setup, and real-time analytics layers that turn raw data into decisions.',
    span: 'md:col-span-2',
    tall: false,
    wide: true,
  },
  {
    icon: Workflow,
    title: 'System Integration',
    description: 'We connect fragmented tools into unified workflows. Your POS talks to your inventory. Your inventory talks to your accounting.',
    span: 'md:col-span-1 md:row-span-2',
    tall: true,
    wide: false,
  },
  {
    icon: Palette,
    title: 'UX & Interface Design',
    description: 'Interfaces that reduce complexity, not add to it. Built for operators, not just analysts.',
    span: 'md:col-span-1',
    tall: false,
    wide: false,
  },
  {
    icon: Map,
    title: 'Operational Strategy',
    description: 'We map your workflows and identify automation opportunities before a single line of code is written.',
    span: 'md:col-span-1',
    tall: false,
    wide: false,
  },
  {
    icon: Rocket,
    title: 'Growth Infrastructure',
    description: 'Everything we build is designed to handle the next order of magnitude. No rewrites at 10x. No panic at 100x.',
    span: 'md:col-span-3',
    tall: false,
    wide: true,
    fullWidth: true,
  },
];

export default function Capabilities() {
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
        Array.from(gridRef.current?.querySelectorAll('.capability-card') || []),
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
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
    <section ref={sectionRef} id="capabilities" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="animate-header text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mb-4">
            What We Do
          </p>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            We are not an agency. We are a{' '}
            <span className="gradient-text">product lab.</span>
          </h2>
          <p className="animate-header text-base text-[var(--text-secondary)] max-w-[480px] leading-relaxed">
            Our focus is on building systems, not billing hours.
          </p>
        </div>

        {/* Bento Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {capabilities.map((cap, i) => (
            <div
              key={i}
              className={`capability-card card-surface p-8 hover:border-[var(--border-hover)] transition-all duration-400 hover:-translate-y-1 group ${cap.span}`}
            >
              {cap.fullWidth && (
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none rounded-2xl animate-grid-pan"
                  style={{
                    background: 'radial-gradient(circle, rgba(124,58,237,0.15) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
              )}

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/10 flex items-center justify-center mb-5">
                  <cap.icon size={20} className="text-[#7c3aed]" />
                </div>

                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3">{cap.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{cap.description}</p>

                {cap.tall && (
                  <div className="mt-auto pt-6">
                    <svg viewBox="0 0 200 80" className="w-full h-auto" fill="none">
                      <circle cx="30" cy="40" r="10" fill="#141419" stroke="#7c3aed" strokeWidth="2" />
                      <circle cx="170" cy="40" r="10" fill="#141419" stroke="#7c3aed" strokeWidth="2" />
                      <path
                        d="M40 40 Q100 20 160 40"
                        stroke="#7c3aed"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        opacity="0.5"
                      />
                      <circle cx="100" cy="30" r="4" fill="#7c3aed" className="animate-pulse" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
