import { useEffect, useRef } from 'react';
import { Plug, GitMerge, Bot, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Plug,
    number: '01',
    title: 'Connect',
    description: 'Link your sales channels, warehouses, and accounting tools in minutes.',
  },
  {
    icon: GitMerge,
    number: '02',
    title: 'Unify',
    description: 'All data flows into a single source of truth. No more conflicting reports.',
  },
  {
    icon: Bot,
    number: '03',
    title: 'Automate',
    description: 'Set rules for inventory, fulfillment, and alerts. Let the system run the operations.',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Grow',
    description: 'Scale confidently with real-time visibility and infrastructure that adapts.',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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

      // Line fill animation
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 80%',
              end: 'bottom 60%',
              scrub: 1,
            },
          }
        );
      }

      // Step nodes and content
      const stepNodes = Array.from(stepsRef.current?.querySelectorAll('.step-node') || []);
      const stepContents = Array.from(stepsRef.current?.querySelectorAll('.step-content') || []);

      stepNodes?.forEach((node, i) => {
        gsap.fromTo(
          node,
          { scale: 0, backgroundColor: '#0a0a0f' },
          {
            scale: 1,
            backgroundColor: '#7c3aed',
            duration: 0.5,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: node,
              start: 'top 85%',
            },
            delay: i * 0.15,
          }
        );
      });

      stepContents?.forEach((content, i) => {
        gsap.fromTo(
          content,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: content,
              start: 'top 85%',
            },
            delay: i * 0.15,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="animate-header text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mb-4">
            How It Works
          </p>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            From data chaos to operational clarity.
          </h2>
          <p className="animate-header text-base text-[var(--text-secondary)] max-w-[480px] mx-auto leading-relaxed">
            Connect your channels. Let the system handle the rest.
          </p>
        </div>

        {/* Timeline */}
        <div ref={stepsRef} className="relative">
          {/* Desktop horizontal line */}
          <div className="hidden md:block absolute top-[60px] left-0 right-0 h-[2px] bg-[var(--border-subtle)]">
            <div
              ref={lineFillRef}
              className="absolute inset-0 origin-left"
              style={{
                background: 'linear-gradient(90deg, #7c3aed, #c026d3)',
              }}
            />
          </div>

          {/* Mobile vertical line */}
          <div className="md:hidden absolute top-0 bottom-0 left-[28px] w-[2px] bg-[var(--border-subtle)]">
            <div
              className="absolute inset-0 origin-top"
              style={{
                background: 'linear-gradient(180deg, #7c3aed, #c026d3)',
              }}
            />
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, i) => (
              <div key={i} className="relative flex md:flex-col items-start md:items-center gap-6 md:gap-0">
                {/* Node */}
                <div
                  className="step-node relative z-10 w-12 h-12 rounded-full border-2 border-[#7c3aed] bg-[var(--canvas)] flex items-center justify-center shrink-0 md:mb-8"
                >
                  <step.icon size={20} className="text-[#7c3aed]" />
                </div>

                {/* Content */}
                <div className="step-content md:text-center">
                  <span className="text-xs font-medium tracking-[0.1em] text-[var(--text-muted)] block mb-2">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">{step.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-[260px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
