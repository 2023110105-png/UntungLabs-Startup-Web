import { useEffect, useRef, useState } from 'react';
import { FlaskConical, Clock, Users, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statusPills = [
  { icon: FlaskConical, label: 'Active Development', color: '#7c3aed' },
  { icon: Clock, label: 'Private Beta Launch Q3 2025', color: '#2563eb' },
  { icon: Users, label: '15 Early Partners Onboarded', color: '#16a34a' },
  { icon: Zap, label: 'Core Systems Operational', color: '#ea580c' },
];

export default function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  const [partnerCount, setPartnerCount] = useState(0);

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
        Array.from(statusRef.current?.querySelectorAll('.status-pill') || []),
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: statusRef.current,
            start: 'top 85%',
          },
        }
      );

      // Gentle count-up for early partners
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 15,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statusRef.current,
          start: 'top 85%',
        },
        onUpdate: () => setPartnerCount(Math.round(obj.val)),
      });

      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: quoteRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="status" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="animate-header text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mb-4">
            Where We Are Today
          </p>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]">
            Honest progress. Real systems. No vanity metrics.
          </h2>
        </div>

        {/* Status Pills */}
        <div
          ref={statusRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {statusPills.map((pill, i) => (
            <div
              key={i}
              className="status-pill card-surface p-6 text-center flex flex-col items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${pill.color}15` }}
              >
                <pill.icon size={20} style={{ color: pill.color }} />
              </div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {pill.label === '15 Early Partners Onboarded'
                  ? `${partnerCount} Early Partners Onboarded`
                  : pill.label}
              </p>
            </div>
          ))}
        </div>

        {/* Early Access Quote */}
        <div ref={quoteRef} className="max-w-[720px] mx-auto">
          <div className="card-surface p-8 md:p-10 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 w-1 h-full"
              style={{ background: 'linear-gradient(180deg, #7c3aed, #c026d3)' }}
            />
            <p className="text-lg text-[var(--text-primary)] leading-relaxed mb-6 pl-4">
              We are currently testing untungPOS with a small group of F&B and retail operators in
              Jakarta. Their feedback is shaping every feature we ship next. If you run a
              multi-outlet business and want to co-build the system with us — we want to hear from
              you.
            </p>
            <div className="flex items-center gap-3 pl-4">
              <div className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] flex items-center justify-center">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">UL</span>
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">UntungLabs Team</p>
                <p className="text-xs text-[var(--text-muted)]">Jakarta, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
