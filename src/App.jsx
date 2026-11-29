import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Compass,
  IndianRupee,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import HeroVideoStage from './components/HeroVideoStage';
import ServicesScrollShowcase from './components/ServicesScrollShowcase';
import Navbar from './components/Navbar';
import InquiryModal from './components/InquiryModal';
import Footer from './components/Footer';
import { CORE_SERVICES, HERO_MEDIA, TRUST_PILLARS } from './data/seawionData';

const PILLAR_ICONS = {
  quality: ShieldCheck,
  timely: Clock3,
  team: Users,
  cost: IndianRupee,
};

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [inlineForm, setInlineForm] = useState({
    name: '',
    contact: '',
    service: 'Industrial Construction',
    location: '',
    requirements: '',
  });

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
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
      {/* Persistent Fixed Full-Bleed 3D Architectural Backdrop (z-0) */}
      <HeroVideoStage />

      {/* Sticky Frosted Glass Navbar (z-50) */}
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="relative z-10">
        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="flex min-h-[calc(100svh-4.5rem)] w-full items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-xl">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#009E38]/25 bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#009E38]" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#062B12] uppercase">
                  BUILDING A STRONGER TOMORROW
                </span>
              </div>

              {/* Editorial Display Headline */}
              <h1 className="hero-title mt-6 font-extrabold text-[#0F172A]">
                Your Trusted Partner{' '}
                <span className="text-[#009E38]">in Construction</span>
              </h1>

              {/* Concise Corporate Summary */}
              <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
                <strong className="font-semibold text-[#0F172A]">SEAWION ENGINEERING</strong> delivers turnkey civil infrastructure, industrial PEB facilities, modern residential complexes, commercial buildings, and precision vibration-isolated machine foundations.
              </p>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#009E38] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#009E38]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#062B12]"
                >
                  <span>Explore Services</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenQuote('')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B] hover:bg-white"
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight className="h-4 w-4 text-[#009E38]" />
                </button>
              </div>

              {/* Subtle Floating HUD Tag */}
              <div className="mt-10 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3.5 py-2 shadow-xs backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-700 uppercase">
                  {HERO_MEDIA.hudLabel}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FULL-BLEED SLIDE-BY-SLIDE SERVICES ================= */}
        <ServicesScrollShowcase onOpenQuote={handleOpenQuote} />

        {/* ================= WHY CHOOSE SEAWION (FROSTED OVER 3D BACKDROP) ================= */}
        <section
          id="why-seawion"
          className="border-y border-slate-200/70 bg-white/75 py-20 backdrop-blur-md"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#009E38] uppercase">
                  Why Choose Seawion
                </span>
                <h2 className="section-title mt-2 font-extrabold text-[#0F172A]">
                  Four Pillars of Engineering Trust
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Every project is governed by strict material testing, milestone tracking, and transparent BOQ pricing.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.id] || ShieldCheck;
                return (
                  <div
                    key={pillar.id}
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    className="reveal-item rounded-2xl border border-slate-200/80 bg-white/75 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#009E38]/40 hover:bg-white/95 hover:shadow-lg hover:shadow-slate-900/5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#009E38]/10 text-[#009E38]">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-[#F59E0B]">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ABOUT & CONSULTATION (FROSTED OVER 3D BACKDROP) ================= */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white/75 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Corporate Overview */}
              <div className="reveal-item lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#009E38]/10 px-3.5 py-1.5">
                  <Compass className="h-4 w-4 text-[#009E38]" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#062B12] uppercase">
                    About Seawion Engineering
                  </span>
                </div>

                <h2 className="section-title mt-4 font-extrabold text-[#0F172A]">
                  Together We Build Better
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  At <strong className="font-semibold text-[#0F172A]">SEAWION ENGINEERING</strong>, every project is anchored in geotechnical rigor, IS-code structural detailing, and disciplined execution. Whether erecting high-span industrial PEB bays, multi-story residential towers, commercial complexes, or vibration-isolated heavy machine foundations, we deliver enduring structures on schedule.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 backdrop-blur-sm">
                    <p className="font-display text-2xl font-extrabold text-[#009E38]">IS-Code</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">Lab-Verified QA</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 backdrop-blur-sm">
                    <p className="font-display text-2xl font-extrabold text-[#0F172A]">100%</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">Transparent BOQ</p>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-slate-200/80 bg-white/80 p-4 backdrop-blur-sm sm:col-span-1">
                    <p className="font-display text-2xl font-extrabold text-[#F59E0B]">Turnkey</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">Design to Handover</p>
                  </div>
                </div>
              </div>

              {/* Frosted Glass Consultation Form */}
              <div
                id="contact"
                className="reveal-item rounded-2xl border border-slate-200/90 bg-white/80 p-6 shadow-sm backdrop-blur-md lg:col-span-6 sm:p-7"
              >
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Instant Project Quote
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Share your project details for a site assessment &amp; BOQ estimate.
                </p>

                {inlineSubmitted ? (
                  <div className="mt-6 rounded-2xl border border-[#009E38]/25 bg-[#009E38]/8 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#009E38]" />
                    <p className="mt-3 text-base font-bold text-[#0F172A]">
                      Thank you, {inlineForm.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Your inquiry for <span className="font-semibold text-[#062B12]">{inlineForm.service}</span> has been received. Our engineering desk will contact you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInlineSubmitted(false);
                        setInlineForm({
                          name: '',
                          contact: '',
                          service: 'Industrial Construction',
                          location: '',
                          requirements: '',
                        });
                      }}
                      className="mt-4 cursor-pointer text-xs font-semibold text-[#009E38] underline underline-offset-4"
                    >
                      Submit another inquiry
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
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter your name.</span>
                        </p>
                      </div>

                      <div>
                        <label htmlFor="about-contact" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                          Phone / Email *
                        </label>
                        <input
                          id="about-contact"
                          type="text"
                          required
                          minLength={5}
                          placeholder="+91 98XXX XXXXX or email"
                          value={inlineForm.contact}
                          onChange={(e) => setInlineForm({ ...inlineForm, contact: e.target.value })}
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter phone or email.</span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="about-service" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                          Service Category *
                        </label>
                        <select
                          id="about-service"
                          required
                          value={inlineForm.service}
                          onChange={(e) => setInlineForm({ ...inlineForm, service: e.target.value })}
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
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
                          placeholder="City / Industrial Area"
                          value={inlineForm.location}
                          onChange={(e) => setInlineForm({ ...inlineForm, location: e.target.value })}
                          className="seawion-input mt-1 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                        />
                        <p className="seawion-error mt-1 items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Enter project location.</span>
                        </p>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="about-req" className="block text-xs font-semibold tracking-wide text-slate-700 uppercase">
                        Requirements
                      </label>
                      <textarea
                        id="about-req"
                        rows={2}
                        placeholder="Built-up area, load specs, or timeline..."
                        value={inlineForm.requirements}
                        onChange={(e) => setInlineForm({ ...inlineForm, requirements: e.target.value })}
                        className="seawion-input mt-1 w-full resize-none rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm outline-none focus:border-[#009E38] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009E38] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#009E38]/25 transition-all hover:bg-[#062B12]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Project Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Forest Green Footer (#062B12) */}
      <Footer onOpenQuote={handleOpenQuote} />

      {/* Consultation Modal */}
      <InquiryModal
        isOpen={modalOpen}
        initialService={modalService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
