import { useEffect, useRef } from 'react';
import { Target, Lightbulb, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Target,
    title: 'The Problem We Saw',
    text: 'We watched friends lose weekends reconciling spreadsheets across three different apps. We saw store managers stuck between POS terminals that do not talk to inventory, and inventory that does not talk to accounting. The gap between "what software promises" and "what operators actually experience" is massive — especially in Indonesia.',
  },
  {
    icon: Lightbulb,
    title: 'Why We Started',
    text: 'UntungLabs began as a side project to fix our own operational headaches. When other founders asked us to adapt it for their stores, we realized the problem was universal. So we committed: build one cohesive system that actually understands multi-outlet, multi-channel business in Southeast Asia.',
  },
  {
    icon: Rocket,
    title: 'Where We Are Headed',
    text: 'Our roadmap is public and aggressive. POS first, then unified analytics, then commerce connectors. Every feature ships only after it survives real-world testing with our early partners. We are building slowly, but we are building it right — because migration cost is the hidden tax most startups ignore.',
  },
];

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        Array.from(textRef.current?.querySelectorAll('.animate-line') || []),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        Array.from(pillarsRef.current?.querySelectorAll('.pillar-card') || []),
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="vision" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Manifesto Header */}
        <div className="max-w-[720px] mx-auto text-center relative mb-20">
          <div
            ref={quoteRef}
            className="absolute -top-16 left-1/2 -translate-x-1/2 text-[200px] leading-[0.4] pointer-events-none select-none"
            style={{ color: 'rgba(124, 58, 237, 0.08)' }}
          >
            &ldquo;
          </div>

          <div ref={textRef} className="relative z-10">
            <h2 className="animate-line text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
              We're not building tools.
            </h2>
            <h2 className="animate-line text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] mt-2">
              We're building the{' '}
              <span className="gradient-text">infrastructure</span>{' '}
              for modern business.
            </h2>
            <p className="animate-line text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mt-8">
              — UntungLabs Manifesto
            </p>
          </div>
        </div>

        {/* Founder Story / Why We Built This */}
        <div ref={pillarsRef} className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="pillar-card card-surface p-8 hover:border-[var(--border-hover)] transition-all duration-400 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/10 flex items-center justify-center mb-5">
                <pillar.icon size={20} className="text-[#7c3aed]" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3">{pillar.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
