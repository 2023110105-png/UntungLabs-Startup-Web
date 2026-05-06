import { useEffect, useRef } from 'react';
import { LayoutGrid, TrendingUp, Layers } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: LayoutGrid,
    title: 'Structured',
    description: 'Systems designed with logic and hierarchy. No more patchwork workflows.',
  },
  {
    icon: TrendingUp,
    title: 'Measurable',
    description: 'Real-time visibility into what drives revenue and what drains it.',
  },
  {
    icon: Layers,
    title: 'Scalable',
    description: 'Architected to handle 10x growth without a platform migration.',
  },
];

export default function Positioning() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(textRef.current?.querySelectorAll('.animate-item') || []),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        Array.from(cardsRef.current?.querySelectorAll('.value-card') || []),
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          },
        }
      );

      // SVG line animation
      const lines = Array.from(svgRef.current?.querySelectorAll('.connect-line') || []);
      if (lines) {
        lines.forEach((line) => {
          const pathLength = (line as SVGPathElement).getTotalLength?.() || 200;
          gsap.set(line, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
          gsap.to(line, {
            strokeDashoffset: 0,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svgRef.current,
              start: 'top 80%',
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div ref={textRef}>
            <p className="animate-item text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mb-6">
              Why We Exist
            </p>
            <h2 className="animate-item text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-6">
              Most businesses don't fail because of bad products. They fail because their{' '}
              <span className="gradient-text">systems break under growth.</span>
            </h2>
            <p className="animate-item text-base text-[var(--text-secondary)] max-w-[520px] leading-relaxed">
              We've seen it repeatedly — manual spreadsheets, disconnected tools, and reactive
              processes that collapse at scale. UntungLabs builds the infrastructure that keeps
              operations smooth, data connected, and teams aligned as you grow.
            </p>

            {/* Value Cards */}
            <div ref={cardsRef} className="grid sm:grid-cols-3 gap-4 mt-10">
              {values.map((value, i) => (
                <div
                  key={i}
                  className="value-card card-surface p-6 hover:border-[var(--border-hover)] transition-all duration-400 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/10 flex items-center justify-center mb-4">
                    <value.icon size={20} className="text-[#7c3aed]" />
                  </div>
                  <h3 className="text-base font-medium text-[var(--text-primary)] mb-2">{value.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: SVG Visual */}
          <div className="flex items-center justify-center">
            <svg
              ref={svgRef}
              viewBox="0 0 400 300"
              className="w-full max-w-[400px] h-auto"
              fill="none"
            >
              {/* Fragmented system (left) */}
              <rect x="30" y="40" width="60" height="40" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <rect x="110" y="30" width="50" height="35" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <rect x="50" y="100" width="55" height="45" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <rect x="120" y="95" width="45" height="40" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <rect x="35" y="165" width="50" height="35" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
              <rect x="105" y="155" width="55" height="40" rx="6" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />

              {/* Tangled lines */}
              <path className="connect-line" d="M60 80 Q80 120 77 100" stroke="#52525b" strokeWidth="1.5" fill="none" opacity="0.6" />
              <path className="connect-line" d="M135 65 Q100 90 105 95" stroke="#52525b" strokeWidth="1.5" fill="none" opacity="0.6" />
              <path className="connect-line" d="M77 145 Q90 160 60 165" stroke="#52525b" strokeWidth="1.5" fill="none" opacity="0.6" />
              <path className="connect-line" d="M142 135 Q160 145 132 155" stroke="#52525b" strokeWidth="1.5" fill="none" opacity="0.6" />

              {/* Arrow to organized */}
              <path className="connect-line" d="M180 150 L220 150 M210 140 L220 150 L210 160" stroke="#7c3aed" strokeWidth="2" fill="none" />

              {/* Organized system (right) */}
              <rect x="240" y="50" width="130" height="50" rx="8" fill="#141419" stroke="#7c3aed" strokeWidth="1.5" />
              <rect x="240" y="115" width="130" height="50" rx="8" fill="#141419" stroke="#7c3aed" strokeWidth="1.5" />
              <rect x="240" y="180" width="130" height="50" rx="8" fill="#141419" stroke="#7c3aed" strokeWidth="1.5" />

              {/* Clean connections */}
              <path className="connect-line" d="M305 100 L305 115" stroke="#7c3aed" strokeWidth="2" fill="none" opacity="0.8" />
              <path className="connect-line" d="M305 165 L305 180" stroke="#7c3aed" strokeWidth="2" fill="none" opacity="0.8" />

              {/* Central hub */}
              <circle cx="305" cy="150" r="12" fill="#7c3aed" opacity="0.2" />
              <circle cx="305" cy="150" r="6" fill="#7c3aed" />

              {/* Labels */}
              <text x="90" y="250" textAnchor="middle" fill="#71717a" fontSize="12" fontFamily="Inter">Fragmented</text>
              <text x="305" y="250" textAnchor="middle" fill="#a78bfa" fontSize="12" fontFamily="Inter">Unified</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
