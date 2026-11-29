import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock3,
  Cog,
  Compass,
  Factory,
  Home,
  IndianRupee,
  Layers,
  Play,
  Pause,
  ShieldCheck,
  Users,
  AlertCircle,
  Send,
} from 'lucide-react';
import ConstructionScene3D from './components/ConstructionScene3D';
import Navbar from './components/Navbar';
import InquiryModal from './components/InquiryModal';
import Footer from './components/Footer';
import {
  CONSTRUCTION_STAGES,
  CORE_SERVICES,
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

export default function App() {
  const [activeService, setActiveService] = useState('building');
  const [activeStageId, setActiveStageId] = useState('complete');
  const [autoPlay, setAutoPlay] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  // Inline About/Contact form state
  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [inlineForm, setInlineForm] = useState({
    name: '',
    phone: '',
    service: 'Industrial Construction',
    location: '',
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

  const currentStage =
    CONSTRUCTION_STAGES.find((s) => s.id === activeStageId) || CONSTRUCTION_STAGES[3];
  const currentServiceObj =
    CORE_SERVICES.find((s) => s.id === activeService) || CORE_SERVICES[2];

  const handleSelectStage = (stageId) => {
    setAutoPlay(false);
    setActiveStageId(stageId);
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
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F8FAFC] text-[#0F172A]">
      {/* Fixed 3D Architectural Canvas (z-0) */}
      <ConstructionScene3D
        activeService={activeService}
        stageProgress={currentStage.progress}
        autoPlay={autoPlay}
        scrollProgress={scrollProgress}
      />

      {/* Subtle Blueprint Grid + Soft Readability Scrim (z-[1]) */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none fixed inset-0 z-[1] bg-gradient-to-r from-[#F8FAFC]/92 via-[#F8FAFC]/76 to-[#F8FAFC]/35"
      />

      {/* Top Glass Navbar (z-50) */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Content (z-10) */}
      <main className="relative z-10">
        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="mx-auto flex min-h-[min(100svh,58rem)] max-w-7xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32"
        >
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {/* Brand Tagline Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#009E38]/25 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#083D19] uppercase sm:text-xs">
                  BUILDING A STRONGER TOMORROW
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="hero-title mt-5 font-bold text-slate-900">
                Your Trusted Partner{' '}
                <span className="relative inline-block text-[#009E38]">
                  in Construction
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 14"
                    fill="none"
                    className="mt-1 w-full text-[#F59E0B]"
                  >
                    <path
                      d="M2 10C78 2 214 1 318 8"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              {/* 3-Second Clarity Subheadline */}
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                <strong className="font-semibold text-slate-900">SEAWION ENGINEERING</strong> delivers end-to-end civil &amp; structural execution across{' '}
                <span className="font-medium text-[#083D19]">
                  Industrial Facilities, Residential Complexes, Commercial Buildings, and Precision Machine Foundations
                </span>
                —engineered to strict IS-code standards with milestone-driven delivery.
              </p>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#009E38] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#009E38]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083D19]"
                >
                  <span>Explore Services</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenQuote('')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B] hover:bg-[#F59E0B]/12"
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-4 w-4 text-[#009E38]" />
                </button>
              </div>

              {/* Live Interactive 3D Stage Selector */}
              <div className="glass-card mt-9 rounded-2xl p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#009E38]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-slate-700 uppercase">
                      Live 3D Construction Stage
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoPlay((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#009E38] hover:text-[#009E38]"
                  >
                    {autoPlay ? (
                      <>
                        <Pause className="h-3 w-3 text-[#F59E0B]" />
                        <span>Auto-Build ON</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 text-[#009E38]" />
                        <span>Auto-Build</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {CONSTRUCTION_STAGES.map((stage) => {
                    const isActive = !autoPlay && activeStageId === stage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleSelectStage(stage.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[#083D19] text-white shadow-sm'
                            : 'border border-slate-200 bg-white/90 text-slate-700 hover:border-[#009E38] hover:text-[#009E38]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'text-[#F59E0B]' : 'text-slate-400'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span>{stage.label}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-xs font-medium text-slate-600">
                  <span className="font-semibold text-[#083D19]">
                    {autoPlay ? 'Real-Time Sequence:' : `${currentStage.label} Phase:`}
                  </span>{' '}
                  {autoPlay
                    ? 'Self-constructing floor-by-floor in real time — select a stage or hover any service below to inspect.'
                    : currentStage.summary}
                </p>
              </div>
            </div>

            {/* Right Column: Live 3D Telemetry Card (Desktop) */}
            <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
              <div className="glass-card w-full max-w-xs rounded-2xl p-5">
                <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#009E38] uppercase">
                    3D Model Active
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#009E38]" />
                    60 FPS WebGL
                  </span>
                </div>
                <p className="mt-3 text-base font-bold text-slate-900">
                  {currentServiceObj.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {currentServiceObj.tagline}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {CORE_SERVICES.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setActiveService(svc.id)}
                      className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition-all ${
                        activeService === svc.id
                          ? 'bg-[#009E38] text-white'
                          : 'bg-slate-100/80 text-slate-700 hover:bg-[#009E38]/12 hover:text-[#083D19]'
                      }`}
                    >
                      {svc.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CORE SERVICES SECTION ================= */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#009E38] uppercase">
                Core Capabilities
              </span>
              <h2 className="section-title mt-2 font-bold text-slate-900">
                Engineered for Every Structural Scale
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Hover or tap any service card to morph the live 3D architectural model in the background.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Building2;
              const isSelected = activeService === service.id;

              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveService(service.id)}
                  onClick={() => setActiveService(service.id)}
                  className={`glass-card group relative flex cursor-pointer flex-col justify-between rounded-2xl p-6 transition-all duration-300 sm:p-7 ${
                    isSelected
                      ? 'ring-2 ring-[#009E38] shadow-xl shadow-[#009E38]/12'
                      : 'hover:-translate-y-1 hover:ring-1 hover:ring-[#009E38]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? 'bg-[#009E38] text-white'
                            : 'bg-[#009E38]/10 text-[#009E38] group-hover:bg-[#009E38] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full border border-[#009E38]/20 bg-[#009E38]/8 px-3 py-1 font-mono text-[11px] font-semibold text-[#083D19]">
                        {service.specBadge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#009E38] uppercase">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009E38]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {service.metric}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenQuote(service.title);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#083D19] transition-colors hover:text-[#009E38]"
                    >
                      <span>Consult on this</span>
                      <ArrowUpRight className="h-4 w-4 text-[#F59E0B]" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================= WHY CHOOSE SEAWION (4-PILLAR STRIP) ================= */}
        <section id="why-seawion" className="bg-[#083D19] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F59E0B] uppercase">
                  Why Choose Seawion
                </span>
                <h2 className="section-title mt-2 font-bold text-white">
                  Four Pillars of Structural Trust
                </h2>
              </div>
              <p className="max-w-md text-sm text-emerald-100/80">
                Every Seawion project is governed by rigorous material testing, transparent BOQ engineering, and disciplined site supervision.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || ShieldCheck;
                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-white/12 bg-white/6 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#F59E0B]/50 hover:bg-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#009E38] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#F59E0B]">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FEATURED PROJECTS SECTION ================= */}
        <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#009E38] uppercase">
                Execution Portfolio
              </span>
              <h2 className="section-title mt-2 font-bold text-slate-900">
                Representative Civil &amp; Industrial Works
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Select any project benchmark to preview its structural typology in the 3D viewport.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                onMouseEnter={() => setActiveService(proj.serviceId)}
                onClick={() => setActiveService(proj.serviceId)}
                className={`glass-card flex cursor-pointer flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1 ${
                  activeService === proj.serviceId
                    ? 'ring-2 ring-[#009E38]'
                    : 'hover:ring-1 hover:ring-[#009E38]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#083D19]/8 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#083D19] uppercase">
                      {proj.serviceId}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#009E38]">
                      {proj.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {proj.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {proj.location}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700">
                    {proj.scope}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3">
                  <span className="font-mono text-xs font-semibold text-slate-800">
                    {proj.area}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= ABOUT & VISION + INQUIRY SECTION ================= */}
        <section id="about" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left: About & Vision */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#009E38]/10 px-3.5 py-1.5">
                  <Compass className="h-4 w-4 text-[#009E38]" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#083D19] uppercase">
                    About Seawion Engineering
                  </span>
                </div>

                <h2 className="section-title mt-4 font-bold text-slate-900">
                  Together We Build Better
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  At <strong className="font-semibold text-slate-900">SEAWION ENGINEERING</strong>, every structure begins with disciplined geotechnical understanding, IS-code structural detailing, and transparent execution. Whether we are casting a vibration-isolated heavy machine foundation or raising a multi-story commercial tower, our commitment remains unchanged: uncompromising structural integrity and on-schedule delivery.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
                    <p className="font-display text-2xl font-bold text-[#009E38]">IS-Code</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      Compliant Structural QA
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
                    <p className="font-display text-2xl font-bold text-[#083D19]">100%</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      Transparent BOQ Pricing
                    </p>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-slate-200/80 bg-white/80 p-4 sm:col-span-1">
                    <p className="font-display text-2xl font-bold text-[#F59E0B]">4 Core</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      Civil &amp; Industrial Verticals
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Direct Project Inquiry Form */}
              <div id="contact" className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm lg:col-span-6 sm:p-7">
                <h3 className="text-xl font-bold text-slate-900">
                  Start a Project Conversation
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Need a site visit, structural estimate, or machine foundation consultation? Send your details directly.
                </p>

                {inlineSubmitted ? (
                  <div className="mt-6 rounded-2xl border border-[#009E38]/25 bg-[#009E38]/8 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#009E38]" />
                    <p className="mt-3 text-base font-bold text-slate-900">
                      Thank you, {inlineForm.name}!
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Your inquiry for <span className="font-semibold text-[#083D19]">{inlineForm.service}</span> has been logged. Our engineering desk will reach out shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInlineSubmitted(false);
                        setInlineForm({
                          name: '',
                          phone: '',
                          service: 'Industrial Construction',
                          location: '',
                          message: '',
                        });
                      }}
                      className="mt-4 cursor-pointer text-xs font-semibold text-[#009E38] underline underline-offset-4"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="about-name" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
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
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter your name.</span>
                        </p>
                      </div>

                      <div>
                        <label htmlFor="about-phone" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                          Phone *
                        </label>
                        <input
                          id="about-phone"
                          type="tel"
                          required
                          pattern="^[0-9+\-\s()]{7,18}$"
                          autocomplete="tel"
                          placeholder="+91 98XXX XXXXX"
                          value={inlineForm.phone}
                          onChange={(e) => setInlineForm({ ...inlineForm, phone: e.target.value })}
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter a valid phone number.</span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="about-service" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                          Service Type *
                        </label>
                        <select
                          id="about-service"
                          required
                          value={inlineForm.service}
                          onChange={(e) => setInlineForm({ ...inlineForm, service: e.target.value })}
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        >
                          {CORE_SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="about-location" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                          Project Location *
                        </label>
                        <input
                          id="about-location"
                          type="text"
                          required
                          minLength={2}
                          placeholder="City / Site Area"
                          value={inlineForm.location}
                          onChange={(e) => setInlineForm({ ...inlineForm, location: e.target.value })}
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter project location.</span>
                        </p>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="about-message" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                        Message
                      </label>
                      <textarea
                        id="about-message"
                        rows={2}
                        placeholder="Brief project requirements..."
                        value={inlineForm.message}
                        onChange={(e) => setInlineForm({ ...inlineForm, message: e.target.value })}
                        className="seawion-input mt-1 w-full resize-none rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009E38] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#009E38]/25 transition-all hover:bg-[#F59E0B] hover:text-slate-950"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Project Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modern Dark-Green Architectural Footer */}
      <Footer onOpenQuote={handleOpenQuote} />

      {/* Project Consultation / Quote Modal */}
      <InquiryModal
        isOpen={modalOpen}
        initialService={modalService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
