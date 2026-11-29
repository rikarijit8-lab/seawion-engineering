import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock3,
  Cog,
  Compass,
  Eye,
  Factory,
  Home,
  IndianRupee,
  Orbit,
  Pause,
  Play,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import ConstructionScene3D from './components/ConstructionScene3D';
import Navbar from './components/Navbar';
import InquiryModal from './components/InquiryModal';
import Footer from './components/Footer';
import {
  CONSTRUCTION_STAGES,
  CORE_SERVICES,
  ENGINEERING_METRICS,
  FEATURED_PROJECTS,
  TRUST_PILLARS,
} from './data/seawionData';

const SERVICE_ICONS = {
  industrial: Factory,
  residential: Home,
  building: Building2,
  machine: Cog,
};

const PILLAR_ICONS = {
  quality: ShieldCheck,
  timely: Clock3,
  team: Users,
  cost: IndianRupee,
};

function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const current = value * eased;
            setDisplay(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : display}
      {suffix}
    </span>
  );
}

export default function App() {
  const [activeService, setActiveService] = useState('building');
  const [activeStageId, setActiveStageId] = useState('complete');
  const [autoPlay, setAutoPlay] = useState(true);
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  // Inline consultation form
  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [inlineForm, setInlineForm] = useState({
    name: '',
    contact: '',
    service: 'Industrial Construction',
    scale: '',
    message: '',
  });

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Staggered Scroll Reveals
  useEffect(() => {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const currentStage =
    CONSTRUCTION_STAGES.find((s) => s.id === activeStageId) || CONSTRUCTION_STAGES[3];
  const currentServiceObj =
    CORE_SERVICES.find((s) => s.id === activeService) || CORE_SERVICES[2];

  const handleSelectStage = (stageId) => {
    setAutoPlay(false);
    setActiveStageId(stageId);
  };

  const handleViewIn3D = (serviceId) => {
    setActiveService(serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (serviceTitle = '') => {
    setModalService(serviceTitle);
    setModalOpen(true);
  };

  const handleInlineSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setInlineSubmitted(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#06110B] text-slate-100">
      {/* Photorealistic 3D Architectural Canvas (z-0) */}
      <ConstructionScene3D
        activeService={activeService}
        stageProgress={currentStage.progress}
        autoPlay={autoPlay}
        orbitEnabled={orbitEnabled}
        scrollProgress={scrollProgress}
      />

      {/* Subtle Dark Gradient Scrim for 100% Text Readability (z-[1]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-r from-[#06110B]/92 via-[#06110B]/62 to-[#06110B]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-t from-[#06110B] via-transparent to-[#06110B]/40"
      />

      {/* Floating Glass Pill Navbar (z-50) */}
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="relative z-10">
        {/* ================= HERO SECTION (100svh) ================= */}
        <section
          id="home"
          className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pt-28 pb-8 sm:px-6 lg:px-8 lg:pt-32 lg:pb-10"
        >
          <div className="my-auto grid grid-cols-1 items-end gap-8 py-6 lg:grid-cols-12">
            {/* Left Copy (max-w-xl) */}
            <div className="max-w-xl lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00C848]/35 bg-[#0A1911]/80 px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#00C848] shadow-[0_0_10px_#00C848]" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-emerald-300 uppercase">
                  BUILDING A STRONGER TOMORROW
                </span>
              </div>

              <h1 className="hero-title mt-6 font-extrabold text-white">
                Your Trusted Partner{' '}
                <span className="bg-gradient-to-r from-[#00C848] via-emerald-300 to-[#F59E0B] bg-clip-text text-transparent">
                  in Construction
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong className="font-semibold text-white">SEAWION ENGINEERING</strong> architects and executes high-load{' '}
                <span className="text-emerald-300">
                  Industrial Hubs, Biophilic Residential Towers, Corporate Buildings, and Precision Machine Foundations
                </span>{' '}
                with strict IS-code discipline.
              </p>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleOpenQuote('')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#009E38] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(0,158,56,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F59E0B] hover:text-slate-950"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/6 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00C848]/60 hover:bg-white/12"
                >
                  <span>Explore 3D Showcase</span>
                </a>
              </div>
            </div>

            {/* Right Active Model Indicator (Desktop) */}
            <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
              <div className="obsidian-glass w-full max-w-xs rounded-2xl p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#00C848] uppercase">
                    Active 3D Scene
                  </span>
                  <span className="font-mono text-[11px] text-[#F59E0B]">
                    PBR • 60 FPS
                  </span>
                </div>
                <p className="mt-3 font-display text-lg font-bold text-white">
                  {currentServiceObj.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {currentServiceObj.tagline}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {CORE_SERVICES.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setActiveService(svc.id)}
                      className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-left font-mono text-[11px] font-medium transition-all ${
                        activeService === svc.id
                          ? 'bg-[#009E38] text-white shadow-[0_0_14px_rgba(0,158,56,0.45)]'
                          : 'bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      {svc.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Floating Glass HUD Bar */}
          <div className="obsidian-glass rounded-2xl p-3.5 sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Phase Scrubber */}
              <div className="flex flex-wrap items-center gap-2">
                {CONSTRUCTION_STAGES.map((stage) => {
                  const isActive = !autoPlay && activeStageId === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => handleSelectStage(stage.id)}
                      className={`cursor-pointer rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-[#009E38] text-white shadow-[0_0_16px_rgba(0,158,56,0.45)]'
                          : 'border border-white/10 bg-white/5 text-slate-300 hover:border-[#00C848]/50 hover:text-white'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>

              {/* Controls: Auto-Build + 3D Orbit */}
              <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                <span className="hidden text-xs text-slate-400 xl:inline">
                  {autoPlay ? 'Autonomous build sequence active' : currentStage.summary}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoPlay((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/12 bg-white/6 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-[#00C848] hover:text-[#00C848]"
                  >
                    {autoPlay ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#F59E0B]" />
                        <span>Pause Build</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#00C848]" />
                        <span>Auto-Build</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrbitEnabled((v) => !v)}
                    aria-pressed={orbitEnabled}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                      orbitEnabled
                        ? 'bg-[#F59E0B] text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.45)]'
                        : 'border border-white/12 bg-white/6 text-slate-200 hover:border-[#F59E0B] hover:text-[#F59E0B]'
                    }`}
                  >
                    <Orbit className="h-3.5 w-3.5" />
                    <span>{orbitEnabled ? '3D Orbit ON' : '3D Orbit'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= INTERACTIVE SERVICES BENTO GRID ================= */}
        <section id="services" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#00C848] uppercase">
                Core Engineering Verticals
              </span>
              <h2 className="section-title mt-2 font-extrabold text-white">
                Bento-Engineered Capabilities
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Hover any card to morph the live 3D twilight scene, or click <strong className="text-slate-200">View in 3D</strong> to inspect its structural assembly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] || Building2;
              const isSelected = activeService === service.id;
              // Asymmetric Bento spans: 7 / 5 on row 1, 5 / 7 on row 2
              const colSpan =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveService(service.id)}
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className={`reveal-item bento-card ${colSpan} flex flex-col justify-between rounded-3xl p-6 sm:p-8 ${
                    isSelected ? 'border-[#00C848]/60 ring-1 ring-[#00C848]/40' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors ${
                          isSelected
                            ? 'border-[#00C848] bg-[#009E38] text-white'
                            : 'border-white/12 bg-white/5 text-[#00C848]'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#F59E0B]">
                        {service.metric}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-medium tracking-wide text-emerald-300/90 uppercase">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => handleViewIn3D(service.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/6 px-3.5 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-[#00C848] hover:bg-[#00C848]/15 hover:text-[#00C848]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View in 3D</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenQuote(service.title)}
                      className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-slate-200 transition-colors hover:text-[#F59E0B]"
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================= WHY SEAWION (METRICS & 4 PILLARS STRIP) ================= */}
        <section id="why-seawion" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="obsidian-glass rounded-3xl p-6 sm:p-10 lg:p-12">
            {/* Animated Engineering Counters */}
            <div className="grid grid-cols-2 gap-6 border-b border-white/10 pb-10 lg:grid-cols-4">
              {ENGINEERING_METRICS.map((m) => (
                <div key={m.id} className="reveal-item">
                  <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    <AnimatedCounter
                      value={m.value}
                      decimals={m.decimals || 0}
                      suffix={m.suffix}
                    />
                  </p>
                  <p className="mt-1.5 font-mono text-xs tracking-wider text-emerald-300/80 uppercase">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* 4 Pillars Strip */}
            <div className="mt-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#F59E0B] uppercase">
                  Why Choose Seawion
                </span>
                <h2 className="section-title mt-2 font-extrabold text-white">
                  Four Pillars of Structural Trust
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                Governed by strict IS-code material verification, critical-path scheduling, and transparent BOQ engineering.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.id] || ShieldCheck;
                return (
                  <div
                    key={pillar.id}
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    className="reveal-item rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#F59E0B]/45 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#009E38]/20 text-[#00C848] ring-1 ring-[#00C848]/35">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-[#F59E0B]">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FEATURED PROJECTS BENTO ================= */}
        <section id="projects" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#00C848] uppercase">
                Execution Benchmarks
              </span>
              <h2 className="section-title mt-2 font-extrabold text-white">
                Delivered Across Scales
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Click any benchmark to switch the live 3D architectural model.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onMouseEnter={() => setActiveService(proj.serviceId)}
                onClick={() => handleViewIn3D(proj.serviceId)}
                style={{ transitionDelay: `${idx * 65}ms` }}
                className={`reveal-item bento-card flex cursor-pointer flex-col justify-between rounded-2xl p-5 text-left ${
                  activeService === proj.serviceId ? 'border-[#00C848]/60' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#00C848]/30 bg-[#00C848]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#00C848] uppercase">
                      {proj.serviceId}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#F59E0B]">
                      {proj.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {proj.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {proj.location}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {proj.scope}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-xs font-semibold text-emerald-300">
                    {proj.area}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================= ABOUT & INSTANT CONSULTATION ================= */}
        <section id="about" className="mx-auto max-w-7xl px-5 pb-24 sm:px-6 lg:px-8">
          <div className="obsidian-glass rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Editorial Story */}
              <div className="reveal-item lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#00C848]/30 bg-[#00C848]/10 px-3.5 py-1.5">
                  <Compass className="h-4 w-4 text-[#00C848]" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                    About Seawion Engineering
                  </span>
                </div>

                <h2 className="section-title mt-4 font-extrabold text-white">
                  Together We Build Better
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  At <strong className="font-semibold text-white">SEAWION ENGINEERING</strong>, every landmark begins with geotechnical clarity, IS-code structural detailing, and disciplined site execution. From vibration-isolated heavy machine foundations to multi-tower residential and corporate landmarks, we build structures engineered to outlast generations.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-display text-2xl font-bold text-[#00C848]">IS-Code</p>
                    <p className="mt-1 text-xs text-slate-400">Lab-Verified QA</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="font-display text-2xl font-bold text-white">100%</p>
                    <p className="mt-1 text-xs text-slate-400">Transparent BOQ</p>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-1">
                    <p className="font-display text-2xl font-bold text-[#F59E0B]">Turnkey</p>
                    <p className="mt-1 text-xs text-slate-400">Design to Handover</p>
                  </div>
                </div>
              </div>

              {/* Glass Consultation Form */}
              <div
                id="contact"
                className="reveal-item rounded-2xl border border-white/12 bg-black/35 p-6 backdrop-blur-md lg:col-span-6 sm:p-7"
              >
                <h3 className="text-xl font-bold text-white">
                  Instant Engineering Consultation
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Submit your project parameters for a structural &amp; BOQ review.
                </p>

                {inlineSubmitted ? (
                  <div className="mt-6 rounded-2xl border border-[#00C848]/35 bg-[#00C848]/10 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#00C848]" />
                    <p className="mt-3 text-base font-bold text-white">
                      Consultation Logged, {inlineForm.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Our senior civil engineering desk will reach out shortly regarding your{' '}
                      <span className="font-semibold text-[#00C848]">{inlineForm.service}</span> project.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInlineSubmitted(false);
                        setInlineForm({
                          name: '',
                          contact: '',
                          service: 'Industrial Construction',
                          scale: '',
                          message: '',
                        });
                      }}
                      className="mt-4 cursor-pointer font-mono text-xs font-semibold text-[#F59E0B] underline underline-offset-4"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="about-name" className="block font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                          Name *
                        </label>
                        <input
                          id="about-name"
                          type="text"
                          required
                          minLength={2}
                          autocomplete="name"
                          placeholder="Your Name"
                          value={inlineForm.name}
                          onChange={(e) => setInlineForm({ ...inlineForm, name: e.target.value })}
                          className="seawion-input mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#00C848] focus:bg-white/10"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter your name.</span>
                        </p>
                      </div>

                      <div>
                        <label htmlFor="about-contact" className="block font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                          Phone / Email *
                        </label>
                        <input
                          id="about-contact"
                          type="text"
                          required
                          minLength={5}
                          placeholder="+91 98XXX XXXXX"
                          value={inlineForm.contact}
                          onChange={(e) => setInlineForm({ ...inlineForm, contact: e.target.value })}
                          className="seawion-input mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#00C848] focus:bg-white/10"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter phone or email.</span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="about-service" className="block font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                          Service Selector *
                        </label>
                        <select
                          id="about-service"
                          required
                          value={inlineForm.service}
                          onChange={(e) => setInlineForm({ ...inlineForm, service: e.target.value })}
                          className="seawion-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#0A1911] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00C848]"
                        >
                          {CORE_SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="about-scale" className="block font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                          Project Scale *
                        </label>
                        <input
                          id="about-scale"
                          type="text"
                          required
                          minLength={2}
                          placeholder="e.g. 60,000 sq.ft / M45 Base"
                          value={inlineForm.scale}
                          onChange={(e) => setInlineForm({ ...inlineForm, scale: e.target.value })}
                          className="seawion-input mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#00C848] focus:bg-white/10"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter project scale.</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009E38] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,158,56,0.4)] transition-all hover:bg-[#F59E0B] hover:text-slate-950"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Consultation Request</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Ultra-Clean Architectural Footer (#040C07) */}
      <Footer onOpenQuote={handleOpenQuote} />

      {/* Quote Modal */}
      <InquiryModal
        isOpen={modalOpen}
        initialService={modalService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
