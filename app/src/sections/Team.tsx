import { useEffect, useRef } from 'react';
import { Linkedin, Twitter } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const founders = [
  {
    initials: 'ZA',
    name: 'Zaki Alhakim',
    role: 'Founder & Product Lead',
    bio: 'Former ops lead at two Jakarta-based F&B chains. Built the first version of untungPOS to solve his own inventory nightmares. Now leading product and early partnerships.',
    links: {
      linkedin: '#',
      twitter: '#',
    },
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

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
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="team" className="relative py-[120px] md:py-[160px] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <p className="animate-header text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase mb-4">
            The People Behind It
          </p>
          <h2 className="animate-header text-3xl md:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] mb-4">
            Built by operators.{' '}
            <span className="gradient-text">For operators.</span>
          </h2>
          <p className="animate-header text-base text-[var(--text-secondary)] max-w-[560px] mx-auto leading-relaxed">
            We are a small team with deep scars from running real businesses. We know what
            breaks at 3 AM on a Saturday — because we have lived it.
          </p>
        </div>

        <div ref={cardRef} className="max-w-[600px] mx-auto">
          {founders.map((founder, i) => (
            <div key={i} className="card-surface p-8 md:p-10 text-center">
              <div
                className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-2xl font-bold text-white"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #c026d3)',
                }}
              >
                {founder.initials}
              </div>

              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-1">{founder.name}</h3>
              <p className="text-sm text-[#a78bfa] mb-4">{founder.role}</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">{founder.bio}</p>

              <div className="flex justify-center gap-4">
                <a
                  href={founder.links.linkedin}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={founder.links.twitter}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
