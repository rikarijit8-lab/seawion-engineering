import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CORE_SERVICES, HERO_MEDIA } from '../data/seawionData';

function FullBleedMachineCutaway() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F8FAFC]">
      {/* Subtle architectural blueprint field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,158,56,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,158,56,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* Right-aligned full-bleed engineering cutaway */}
      <div className="absolute inset-y-0 right-0 flex w-full items-center justify-end pr-4 lg:w-3/4 lg:pr-14">
        <svg
          viewBox="0 0 640 420"
          className="h-auto w-full max-w-3xl opacity-90 drop-shadow-sm"
          aria-hidden="true"
        >
          {/* Sub-soil Excavation Strata */}
          <rect x="60" y="295" width="520" height="80" rx="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M85 320 H555 M85 346 H555" stroke="#CBD5E1" strokeDasharray="8 8" strokeWidth="1.5" />
          {/* Elastomeric Vibration Isolation Pads */}
          {[125, 240, 375, 490].map((x) => (
            <rect key={x} x={x} y="274" width="34" height="21" rx="3" fill="#009E38" />
          ))}
          {/* Deep Reinforced Concrete Inertia Block */}
          <rect x="100" y="182" width="440" height="92" rx="6" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
          {/* Steel Rebar Mesh */}
          <g stroke="#009E38" strokeWidth="1.5" opacity="0.65">
            <line x1="120" y1="208" x2="520" y2="208" />
            <line x1="120" y1="246" x2="520" y2="246" />
            {[160, 220, 280, 340, 400, 460].map((rx) => (
              <line key={rx} x1={rx} y1="190" x2={rx} y2="266" />
            ))}
          </g>
          {/* Precision Anchor Bolts */}
          {[165, 255, 385, 475].map((bx) => (
            <rect key={bx} x={bx} y="145" width="11" height="44" rx="2" fill="#F59E0B" />
          ))}
          {/* Heavy Industrial Press / Turbine Housing */}
          <rect x="155" y="76" width="330" height="86" rx="8" fill="#0F172A" />
          <rect x="178" y="92" width="284" height="12" rx="3" fill="#009E38" />
          <circle cx="425" cy="126" r="22" fill="#F59E0B" />
        </svg>
      </div>
    </div>
  );
}

function SlideBackground({ service, isActive }) {
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setPrimaryFailed(false);
  }, [service.videoSrc]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isActive) {
      v.play().catch(() => {});
    }
  }, [isActive, primaryFailed]);

  const activeSrc = primaryFailed
    ? service.fallbackType === 'hero-video'
      ? HERO_MEDIA.videoSrc
      : null
    : service.videoSrc;

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-700 ease-out ${
        isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {activeSrc ? (
        <div className="h-full w-full">
          <video
            ref={videoRef}
            key={activeSrc}
            src={activeSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setPrimaryFailed(true)}
            style={{ filter: 'contrast(1.08) saturate(1.12)' }}
            className="h-full w-full object-cover object-center opacity-100"
          />
        </div>
      ) : (
        <FullBleedMachineCutaway />
      )}

      {/* Localized Left-Side Text Readability Scrim Only (Right 60% 100% Raw & Vivid) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 32%, rgba(255,255,255,0.0) 58%)',
        }}
      />
      {/* Thin 5% Top & Bottom Edge Blend */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #F8FAFC 0%, transparent 5%, transparent 95%, #F8FAFC 100%)',
        }}
      />
    </div>
  );
}

export default function ServicesScrollShowcase({ onOpenQuote }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(totalScrollable, Math.max(0, -rect.top));
      const progress = scrolled / totalScrollable;
      const idx = Math.min(
        CORE_SERVICES.length - 1,
        Math.max(0, Math.floor(progress * CORE_SERVICES.length))
      );
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSlide = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = sectionTop + (idx / (CORE_SERVICES.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeService = CORE_SERVICES[activeIndex] || CORE_SERVICES[0];

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Core Construction Services"
      className="relative z-10 h-[400vh] w-full"
    >
      {/* Full-Screen Sticky Viewport (100vw x 100svh, zero boxes/frames) */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center overflow-hidden bg-[#F8FAFC]">
        {/* Full-Bleed Edge-to-Edge Backgrounds */}
        {CORE_SERVICES.map((svc, idx) => (
          <SlideBackground
            key={svc.id}
            service={svc}
            isActive={idx === activeIndex}
          />
        ))}

        {/* Open Left Editorial Canvas (No Boxed Cards) */}
        <div
          id="capabilities"
          className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-16 pb-14 sm:px-6 lg:px-8"
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#009E38] uppercase">
                {activeService.step} / 04
              </span>
              <span className="h-px w-8 bg-slate-300" />
              <span className="font-mono text-xs font-semibold tracking-wider text-slate-600 uppercase">
                {activeService.tagline}
              </span>
            </div>

            <h2 className="section-title mt-4 font-extrabold text-[#0F172A]">
              {activeService.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              {activeService.description}
            </p>

            {/* Clean Editorial Engineering Points */}
            <ul className="mt-6 space-y-2.5">
              {activeService.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A] sm:text-base"
                >
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#009E38]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Direct CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote(activeService.title)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#009E38] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#009E38]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#062B12]"
              >
                <span>Consult on {activeService.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Minimal Slide Indicators (01 — 04) */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {CORE_SERVICES.map((svc, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View slide ${svc.step}: ${svc.title}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                    isCurrent
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'bg-white/75 text-slate-600 backdrop-blur-md hover:bg-white hover:text-[#009E38]'
                  }`}
                >
                  <span className={isCurrent ? 'text-[#F59E0B]' : 'text-slate-400'}>
                    {svc.step}
                  </span>
                  <span className="hidden sm:inline">{svc.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
