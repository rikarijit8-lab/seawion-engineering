import { Mail, MapPin, Phone } from 'lucide-react';
import SeawionLogo from './SeawionLogo';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'X (Twitter)',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Footer({ onOpenQuote }) {
  return (
    <footer className="relative z-10 bg-[#062B12] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column with Seamless Transparent Vector Logo */}
          <div className="lg:col-span-5">
            <SeawionLogo variant="dark" className="h-11 w-auto" />
            <p className="mt-4 font-mono text-xs font-semibold tracking-[0.2em] text-[#F59E0B] uppercase">
              Together We Build Better
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-emerald-100/80">
              End-to-end civil infrastructure, industrial PEB facilities, residential complexes, commercial buildings, and precision machine foundations.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  title={item.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-emerald-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-slate-950"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-emerald-200/80 uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <a href="#services" className="transition-colors hover:text-[#F59E0B]">
                  Services
                </a>
              </li>
              <li>
                <a href="#capabilities" className="transition-colors hover:text-[#F59E0B]">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#why-seawion" className="transition-colors hover:text-[#F59E0B]">
                  Why Seawion
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#F59E0B]">
                  About &amp; Quote
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenQuote('')}
                  className="cursor-pointer transition-colors hover:text-[#F59E0B]"
                >
                  Request Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-emerald-200/80 uppercase">
              Engineering Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>Seawion Engineering HQ, Civil &amp; Industrial Infrastructure Hub, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a href="tel:+919800000000" className="transition-colors hover:text-[#F59E0B]">
                  +91 98000 00000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a href="mailto:projects@seawionengineering.com" className="transition-colors hover:text-[#F59E0B]">
                  projects@seawionengineering.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-emerald-100/70 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} SEAWION ENGINEERING. All rights reserved.</p>
          <p className="font-mono tracking-wider text-emerald-200/85">
            BUILDING A STRONGER TOMORROW
          </p>
        </div>
      </div>
    </footer>
  );
}
