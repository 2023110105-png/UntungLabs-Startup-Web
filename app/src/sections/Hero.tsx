import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import ParticleCanvas from '../components/ParticleCanvas';

interface TerminalLine {
  text: string;
  className: string;
  isPrompt?: boolean;
}

const terminalContent: TerminalLine[] = [
  { text: "import { ProductLab, Ecosystem } from '@untunglabs/core';", className: 'c-const' },
  { text: "import { POS, Insight, Commerce } from '@untunglabs/modules';", className: 'c-const' },
  { text: '', className: '' },
  { text: '/**', className: 'c-comment' },
  { text: ' * UntungLabs Product Ecosystem', className: 'c-comment' },
  { text: ' * Building infrastructure for modern business operations.', className: 'c-comment' },
  { text: ' */', className: 'c-comment' },
  { text: '', className: '' },
  { text: "const untungLabs = new ProductLab({", className: 'c-const' },
  { text: "  name: 'UntungLabs',", className: 'c-var' },
  { text: "  mission: 'Empower businesses with scalable systems',", className: 'c-var' },
  { text: "  location: 'Jakarta, ID',", className: 'c-var' },
  { text: '  founded: 2023,', className: 'c-var' },
  { text: '});', className: 'c-const' },
  { text: '', className: '' },
  { text: "const ecosystem = new Ecosystem({", className: 'c-const' },
  { text: '  products: [', className: 'c-var' },
  { text: "    new POS({", className: 'c-const' },
  { text: "      name: 'untungPOS',", className: 'c-var' },
  { text: "      features: ['multi-outlet', 'offline-mode', 'promo-engine'],", className: 'c-string' },
  { text: "      target: ['retail', 'fnb'],", className: 'c-string' },
  { text: '    }),', className: 'c-const' },
  { text: "    new Insight({", className: 'c-const' },
  { text: "      name: 'untungINSIGHT',", className: 'c-var' },
  { text: "      features: ['auto-reporting', 'forecasting', 'cross-platform'],", className: 'c-string' },
  { text: "      target: ['operations', 'analytics'],", className: 'c-string' },
  { text: '    }),', className: 'c-const' },
  { text: "    new Commerce({", className: 'c-const' },
  { text: "      name: 'untungCOMMERCE',", className: 'c-var' },
  { text: "      features: ['channel-sync', 'smart-routing', 'customer-360'],", className: 'c-string' },
  { text: "      target: ['ecommerce', 'omnichannel'],", className: 'c-string' },
  { text: '    }),', className: 'c-const' },
  { text: '  ],', className: 'c-var' },
  { text: "  integrations: ['accounting', 'warehouse', 'marketplace'],", className: 'c-string' },
  { text: "  infra: 'cloud-native',", className: 'c-string' },
  { text: '});', className: 'c-const' },
  { text: '', className: '' },
  { text: 'untungLabs.launch(ecosystem);', className: 'c-const' },
  { text: "console.log('Systems online. Ready to scale.');", className: 'c-const' },
];

const getColorClass = (className: string): string => {
  const colorMap: Record<string, string> = {
    'c-const': 'text-[#a78bfa]',
    'c-var': 'text-[#f472b6]',
    'c-string': 'text-[#34d399]',
    'c-type': 'text-[#60a5fa]',
    'c-comment': 'text-[#71717a]',
    'c-plain': 'text-[var(--text-secondary)]',
    'c-default': 'text-[var(--text-primary)]',
    'c-prompt': 'text-[var(--text-primary)]',
  };
  return colorMap[className] || 'text-[var(--text-secondary)]';
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const terminalContentRef = useRef<HTMLDivElement>(null);
  const [typedLines, setTypedLines] = useState<{ text: string; className: string }[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const isTypingComplete = currentLineIndex >= terminalContent.length;
  const [userInput, setUserInput] = useState('');
  const typingStarted = useRef(false);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to(Array.from(headlineRef.current?.querySelectorAll('.line') || []), { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }, '-=0.3')
      .to(sublineRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .to(terminalRef.current, { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }, '-=0.8');

    return () => { tl.kill(); };
  }, []);

  // Terminal typing effect
  useEffect(() => {
    if (typingStarted.current) return;
    const timer = setTimeout(() => {
      typingStarted.current = true;
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!typingStarted.current) return;
    if (currentLineIndex >= terminalContent.length) return;

    const line = terminalContent[currentLineIndex];
    const duration = line.text.length < 5 ? 20 : 5;
    const timer = setTimeout(() => {
      if (!line.text) {
        setTypedLines((prev) => [...prev, { text: '', className: '' }]);
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
        return;
      }
      if (currentCharIndex < line.text.length) {
        setCurrentCharIndex((prev) => prev + 1);
      } else {
        setTypedLines((prev) => [...prev, { text: line.text, className: line.className }]);
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }
    }, duration);

    return () => clearTimeout(timer);
  }, [currentLineIndex, currentCharIndex]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isTypingComplete) return;
    if (e.key === 'Enter') {
      setTypedLines((prev) => [...prev, { text: `> ${userInput}`, className: 'c-prompt' }]);
      setUserInput('');
    } else if (e.key === 'Backspace') {
      setUserInput((prev) => prev.slice(0, -1));
    } else if (e.key.length === 1) {
      setUserInput((prev) => prev + e.key);
    }
  }, [isTypingComplete, userInput]);

  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCTA = () => {
    const el = document.getElementById('cta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <ParticleCanvas />

      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 pt-[72px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-72px)] py-12">
          {/* Left: Text */}
          <div className="flex flex-col gap-6">
            <p
              ref={eyebrowRef}
              className="text-xs font-medium tracking-[0.15em] text-[var(--text-muted)] uppercase opacity-0 translate-y-5"
            >
              Product Lab for Modern Business
            </p>

            <h1
              ref={headlineRef}
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)]"
            >
              <span className="line block opacity-0 translate-y-10">We build systems</span>
              <span className="line block opacity-0 translate-y-10">
                that power{' '}
                <span className="gradient-text">real business growth.</span>
              </span>
            </h1>

            <p
              ref={sublineRef}
              className="text-base md:text-lg text-[var(--text-secondary)] max-w-[520px] leading-relaxed opacity-0 translate-y-5"
            >
              UntungLabs is a product lab developing tools for operations, analytics, and commerce
              — built to scale with your business.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 opacity-0 translate-y-5">
              <button onClick={scrollToProducts} className="btn-primary flex items-center gap-2 group">
                Explore Products
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={scrollToCTA} className="btn-secondary">
                Build With Us
              </button>
            </div>
          </div>

          {/* Right: Terminal */}
          <div
            ref={terminalRef}
            className="opacity-0 scale-[0.95]"
          >
            <div className="bg-[var(--surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden shadow-2xl">
              {/* Terminal header */}
              <div className="flex items-center gap-3 px-5 py-3 border-b border-[var(--border-subtle)]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                  <div className="w-3 h-3 rounded-full bg-[#eab308]" />
                  <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
                </div>
                <div className="ml-2 bg-[var(--surface)] px-3 py-1 rounded-md">
                  <span className="text-xs text-[var(--text-muted)] font-mono">untunglabs.ts</span>
                </div>
              </div>

              {/* Terminal content */}
              <div
                ref={terminalContentRef}
                className="p-5 font-mono text-[13px] leading-relaxed min-h-[320px] max-h-[420px] overflow-y-auto"
              >
                {typedLines.map((line, i) => (
                  <div key={i} className={line.className ? getColorClass(line.className) : ''}>
                    {line.text || '\u00A0'}
                  </div>
                ))}
                {currentLineIndex < terminalContent.length && (
                  <div className={getColorClass(terminalContent[currentLineIndex].className)}>
                    {terminalContent[currentLineIndex].text.slice(0, currentCharIndex)}
                    <span className="inline-block w-2 h-4 bg-[#7c3aed] ml-0.5 animate-pulse" />
                  </div>
                )}
                {isTypingComplete && (
                  <div className="flex items-center gap-1 text-[var(--text-primary)] mt-2">
                    <span>&gt;</span>
                    <span>{userInput}</span>
                    <span className="inline-block w-2 h-4 bg-[#7c3aed] animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
