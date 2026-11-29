import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';

function ArchitecturalFallback({ mode, title }) {
  const [renderReveal, setRenderReveal] = useState(64);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-[#F8FAFC] to-emerald-50/40 p-6 sm:p-8">
      {/* Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,158,56,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,158,56,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#009E38]/25 bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#062B12] shadow-xs">
          <Layers className="h-3.5 w-3.5 text-[#009E38]" />
          {mode === 'machine-cutaway' ? 'ENGINEERING CUTAWAY' : 'ARCHITECTURAL CAD-TO-RENDER'}
        </span>
        <span className="font-mono text-[11px] font-medium text-slate-500">
          {renderReveal}% RENDERED
        </span>
      </div>

      {/* Interactive Blueprint-to-Render Architectural SVG */}
      <div className="relative z-10 my-4 flex flex-1 items-center justify-center">
        {mode === 'machine-cutaway' ? (
          <svg viewBox="0 0 440 240" className="h-auto w-full max-w-md drop-shadow-sm">
            {/* Sub-soil Excavation */}
            <rect x="40" y="168" width="360" height="48" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M55 182 H385 M55 198 H385" stroke="#CBD5E1" strokeDasharray="6 6" />
            {/* Elastomeric Vibration Pads */}
            {[85, 165, 255, 335].map((x) => (
              <rect key={x} x={x} y="154" width="24" height="14" rx="2" fill="#009E38" />
            ))}
            {/* Deep Reinforced Concrete Inertia Block */}
            <rect
              x="70"
              y="98"
              width="300"
              height="56"
              rx="4"
              fill={renderReveal > 45 ? '#CBD5E1' : 'rgba(255,255,255,0.7)'}
              stroke="#0F172A"
              strokeWidth="2"
            />
            {/* Rebar Mesh Overlay */}
            <g opacity={Math.max(0.2, 1 - renderReveal / 120)} stroke="#009E38" strokeWidth="1.2">
              <line x1="85" y1="112" x2="355" y2="112" />
              <line x1="85" y1="138" x2="355" y2="138" />
              {[110, 150, 190, 230, 270, 310].map((rx) => (
                <line key={rx} x1={rx} y1="102" x2={rx} y2="150" />
              ))}
            </g>
            {/* Anchor Bolts */}
            {[115, 175, 265, 325].map((bx) => (
              <rect key={bx} x={bx} y="76" width="8" height="26" rx="1" fill="#F59E0B" />
            ))}
            {/* Heavy Industrial Machinery Mount */}
            <rect
              x="110"
              y="36"
              width="220"
              height="52"
              rx="6"
              fill={renderReveal > 55 ? '#0F172A' : 'transparent'}
              stroke="#0F172A"
              strokeWidth="2"
            />
            <rect x="125" y="46" width="190" height="8" rx="2" fill="#009E38" />
            <circle cx="290" cy="64" r="14" fill="#F59E0B" />
          </svg>
        ) : (
          <svg viewBox="0 0 440 240" className="h-auto w-full max-w-md drop-shadow-sm">
            {/* Foundation Slab */}
            <rect x="65" y="198" width="310" height="16" rx="3" fill="#0F172A" />
            {/* Multi-story RCC & Curtain Glazing */}
            {[0, 1, 2, 3, 4].map((floor) => {
              const y = 166 - floor * 28;
              const isRendered = renderReveal >= (floor + 1) * 18;
              return (
                <g key={floor}>
                  <rect
                    x="95"
                    y={y}
                    width="250"
                    height="24"
                    rx="2"
                    fill={isRendered ? 'rgba(0, 158, 56, 0.14)' : 'rgba(255,255,255,0.65)'}
                    stroke={isRendered ? '#009E38' : '#64748B'}
                    strokeWidth="1.6"
                  />
                  <line x1="95" y1={y + 24} x2="345" y2={y + 24} stroke="#0F172A" strokeWidth="2.5" />
                  {[145, 195, 245, 295].map((cx) => (
                    <line key={cx} x1={cx} y1={y} x2={cx} y2={y + 24} stroke="#94A3B8" strokeWidth="1" />
                  ))}
                </g>
              );
            })}
            {/* Tower Crane Silhouette */}
            <line x1="305" y1="22" x2="305" y2="54" stroke="#F59E0B" strokeWidth="4" />
            <line x1="215" y1="26" x2="345" y2="26" stroke="#F59E0B" strokeWidth="3.5" />
            <line x1="235" y1="26" x2="235" y2="48" stroke="#0F172A" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      {/* Interactive Blueprint-to-Render Scrubber */}
      <div className="relative z-10 flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-semibold text-slate-700">
          {title} — Interactive Elevation Preview
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] text-slate-500 uppercase">CAD</span>
          <input
            type="range"
            min="20"
            max="100"
            value={renderReveal}
            onChange={(e) => setRenderReveal(Number(e.target.value))}
            aria-label={`Adjust blueprint to render reveal for ${title}`}
            className="h-1.5 w-28 cursor-pointer accent-[#009E38]"
          />
          <span className="font-mono text-[10px] font-semibold text-[#009E38] uppercase">Render</span>
        </div>
      </div>
    </div>
  );
}

export default function ServiceMediaViewport({ service }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const tiltRef = useRef(null);

  useEffect(() => {
    setVideoFailed(false);
  }, [service.id, service.videoSrc]);

  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      el.style.transform = `perspective(1200px) rotateX(${(-ny * 3.2).toFixed(2)}deg) rotateY(${(nx * 3.8).toFixed(2)}deg) scale(1.015)`;
    };
    const onLeave = () => {
      el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)';
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={tiltRef}
      className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl transition-transform duration-300 ease-out will-change-transform sm:aspect-[16/10]"
    >
      {!videoFailed ? (
        <div className="service-video-mask relative h-full w-full bg-[#F8FAFC]">
          <video
            key={service.videoSrc}
            src={service.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : (
        <ArchitecturalFallback mode={service.fallbackMode} title={service.title} />
      )}
    </div>
  );
}
