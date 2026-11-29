import { useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Capabilities', href: '#why-seawion' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
];

export default function Navbar({ onOpenQuote }) {
  const drawerRef = useRef(null);
  const openBtnRef = useRef(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const handleClick = (e) => {
      if (e.target === drawer) {
        drawer.close();
        openBtnRef.current?.setAttribute('aria-expanded', 'false');
      }
    };
    const handleClose = () => {
      openBtnRef.current?.setAttribute('aria-expanded', 'false');
    };

    drawer.addEventListener('click', handleClick);
    drawer.addEventListener('close', handleClose);
    return () => {
      drawer.removeEventListener('click', handleClick);
      drawer.removeEventListener('close', handleClose);
    };
  }, []);

  const openDrawer = () => {
    drawerRef.current?.showModal();
    openBtnRef.current?.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
    openBtnRef.current?.setAttribute('aria-expanded', 'false');
  };

  const handleMobileNavClick = (href) => {
    closeDrawer();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-3 right-0 left-0 z-50 px-3 sm:top-4 sm:px-6">
        <div className="obsidian-nav mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl px-3.5 sm:px-5">
          {/* Left: Illuminated Dark-Glass Pill Container for SEAWION_LOGO.jpeg */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C848]"
            aria-label="Seawion Engineering Home"
          >
            <div className="overflow-hidden rounded-xl border border-white/20 bg-white px-2.5 py-1 shadow-[0_0_20px_rgba(0,200,72,0.22)]">
              <img
                src="./SEAWION_LOGO.jpeg"
                alt="SEAWION ENGINEERING"
                className="h-7 w-auto scale-[1.06] object-contain sm:h-8"
              />
            </div>
            <span className="hidden font-mono text-[10px] font-semibold tracking-[0.22em] text-emerald-300/90 uppercase xl:inline">
              Engineering
            </span>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/8 hover:text-[#00C848] focus-visible:outline-2 focus-visible:outline-[#00C848]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenQuote('')}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#009E38] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,158,56,0.45)] transition-all duration-200 hover:bg-[#F59E0B] hover:text-slate-950 hover:shadow-[0_0_24px_rgba(245,158,11,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C848]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              ref={openBtnRef}
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded="false"
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-100 transition-colors hover:border-[#00C848] hover:text-[#00C848] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Top-Layer Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile Navigation"
        className="mobile-drawer"
      >
        <div className="ml-auto flex h-full w-[min(20rem,84vw)] flex-col justify-between border-l border-white/10 bg-[#06110B] p-6 text-slate-100 shadow-2xl">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="overflow-hidden rounded-lg bg-white px-2 py-1">
                <img
                  src="./SEAWION_LOGO.jpeg"
                  alt="SEAWION"
                  className="h-7 w-auto scale-[1.06] object-contain"
                />
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Links" className="mt-6 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNavClick(link.href);
                  }}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-slate-200 transition-colors hover:bg-[#00C848]/12 hover:text-[#00C848]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onOpenQuote('');
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009E38] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F59E0B] hover:text-slate-950"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center font-mono text-[11px] tracking-wider text-emerald-300/70 uppercase">
              Together We Build Better
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
