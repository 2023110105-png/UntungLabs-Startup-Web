import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCanvas from '../components/ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({ name: '', email: '', businessType: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = Array.from(headlineRef.current?.querySelectorAll('.word') || []);
      if (words) {
        gsap.fromTo(
          words,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.05,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      gsap.fromTo(
        sublineRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.businessType) return;
    setSubmitting(true);
    // Simulate API call — replace with real endpoint later
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const headlineText = "Let's build the next generation of business systems.";
  const words = headlineText.split(' ');

  return (
    <section ref={sectionRef} id="cta" className="relative py-[120px] md:py-[160px] overflow-hidden">
      <ParticleCanvas />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <h2
              ref={headlineRef}
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)] mb-6"
            >
              {words.map((word, i) => (
                <span key={i} className="word inline-block mr-[0.3em]">
                  {word === 'next' || word === 'generation' ? (
                    <span className="gradient-text">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h2>

            <p
              ref={sublineRef}
              className="text-base md:text-lg text-[var(--text-secondary)] max-w-[480px] leading-relaxed"
            >
              Whether you're modernizing one store or unifying a multi-channel operation — we build
              the infrastructure that scales with you. Join the waitlist and be the first to access
              our beta.
            </p>
          </div>

          {/* Right: Waitlist Form */}
          <div ref={formRef}>
            <div className="card-surface p-8 md:p-10 relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, #7c3aed, transparent 70%)',
                }}
              />

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-[#16a34a]/15 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={28} className="text-[#16a34a]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                    You're on the list!
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    We'll reach out shortly with early access details. Thank you for believing in
                    what we're building.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium tracking-[0.05em] text-[var(--text-muted)] uppercase mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-[var(--canvas)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#7c3aed]/50 focus:ring-1 focus:ring-[#7c3aed]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-medium tracking-[0.05em] text-[var(--text-muted)] uppercase mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full bg-[var(--canvas)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#7c3aed]/50 focus:ring-1 focus:ring-[#7c3aed]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="businessType" className="block text-xs font-medium tracking-[0.05em] text-[var(--text-muted)] uppercase mb-2">
                      Business Type
                    </label>
                    <select
                      id="businessType"
                      required
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full bg-[var(--canvas)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#7c3aed]/50 focus:ring-1 focus:ring-[#7c3aed]/20 transition-all appearance-none"
                      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2352525b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                    >
                      <option value="" disabled className="text-[var(--text-muted)]">
                        Select your industry
                      </option>
                      <option value="retail">Retail</option>
                      <option value="fnb">F&B / Restaurant</option>
                      <option value="ecommerce">E-Commerce</option>
                      <option value="services">Services</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary flex items-center justify-center gap-2 group w-full mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Join Early Access
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-[var(--text-muted)] text-center leading-relaxed">
                    No spam. We'll only email you about beta access and product updates.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
