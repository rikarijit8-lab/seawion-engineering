import { useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import SeawionLogo from './SeawionLogo';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Why Seawion', href: '#why-seawion' },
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
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Left: Seamless Transparent Vector Logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009E38]"
            aria-label="Seawion Engineering Home"
          >
            <SeawionLogo variant="light" className="h-10 w-auto sm:h-11" />
          </a>

          {/* Center Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#009E38]/8 hover:text-[#009E38] focus-visible:outline-2 focus-visible:outline-[#009E38]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Solid #009E38 Get a Quote CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenQuote('')}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#009E38] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#009E38]/25 transition-all duration-200 hover:bg-[#062B12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009E38]"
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
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-colors hover:border-[#009E38] hover:text-[#009E38] lg:hidden"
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
        <div className="ml-auto flex h-full w-[min(20rem,84vw)] flex-col justify-between bg-white p-6 shadow-2xl">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <SeawionLogo variant="light" className="h-9 w-auto" />
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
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
                  className="rounded-xl px-4 py-3 text-base font-semibold text-slate-800 transition-colors hover:bg-[#009E38]/10 hover:text-[#009E38]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onOpenQuote('');
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009E38] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#062B12]"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-xs font-medium text-slate-500">
              Together We Build Better
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
