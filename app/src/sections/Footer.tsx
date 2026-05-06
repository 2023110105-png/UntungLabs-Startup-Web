import { Github, Linkedin, Twitter } from 'lucide-react';

const productLinks = [
  { label: 'untungPOS', href: '#products' },
  { label: 'untungINSIGHT', href: '#products' },
  { label: 'untungCOMMERCE', href: '#products' },
];

const companyLinks = [
  { label: 'Vision', href: '#vision' },
  { label: 'Team', href: '#team' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#cta' },
];

const connectLinks = [
  { label: 'Developer Docs', href: '#' },
  { label: 'API Reference', href: '#' },
  { label: 'Status Page', href: '#' },
  { label: 'Support', href: '#' },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    if (id === '#') return;
    const el = document.getElementById(id.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--canvas)]">
      <div className="max-w-[1280px] mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-2 mb-4">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="footerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#c026d3" />
                  </linearGradient>
                </defs>
                <path
                  d="M8 4C8 4 8 20 8 22C8 26.4183 11.5817 30 16 30C20.4183 30 24 26.4183 24 22V12"
                  stroke="url(#footerLogoGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M24 4L24 14"
                  stroke="url(#footerLogoGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M20 8L24 4L28 8"
                  stroke="url(#footerLogoGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
              <span className="text-[var(--text-primary)] font-semibold">
                untung<span className="text-[var(--text-secondary)]">labs</span>
              </span>
            </a>
            <p className="text-xs tracking-[0.05em] text-[var(--text-muted)] mb-6">
              Building systems. Empowering businesses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase mb-4">
              Products
            </h4>
            <ul className="flex flex-col gap-3">
              {productLinks.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase mb-4">
              Connect
            </h4>
            <ul className="flex flex-col gap-3">
              {connectLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © 2025 UntungLabs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
