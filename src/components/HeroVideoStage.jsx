import { useEffect, useRef } from 'react';
import { HERO_MEDIA } from '../data/seawionData';

export default function HeroVideoStage() {
  const videoRef = useRef(null);
  const tiltRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const tiltEl = tiltRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let targetScrollRatio = 0;
    let smoothedTime = 0;
    let lastScrollTs = 0;
    let isScrubbing = false;

    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let rafId = 0;

    const onScroll = () => {
      const heroRange = Math.max(500, window.innerHeight * 1.15);
      targetScrollRatio = Math.min(1, Math.max(0, window.scrollY / heroRange));
      lastScrollTs = performance.now();
      isScrubbing = window.scrollY > 8 && window.scrollY < heroRange;
    };

    const onPointerMove = (e) => {
      if (!finePointer || prefersReducedMotion) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      targetRy = nx * 2.2;
      targetRx = -ny * 1.6;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    video.playbackRate = 0.85;
    video.play().catch(() => {});

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);

      if (tiltEl && finePointer && !prefersReducedMotion) {
        curRx += (targetRx - curRx) * 0.06;
        curRy += (targetRy - curRy) * 0.06;
        tiltEl.style.transform = `perspective(1200px) rotateX(${curRx.toFixed(3)}deg) rotateY(${curRy.toFixed(3)}deg) scale(1.045)`;
      }

      if (!prefersReducedMotion && video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const recentlyScrolled = now - lastScrollTs < 1200;
        if (isScrubbing && recentlyScrolled) {
          if (!video.paused) video.pause();
          const targetTime = targetScrollRatio * (video.duration - 0.05);
          smoothedTime += (targetTime - smoothedTime) * 0.14;
          if (Math.abs(video.currentTime - smoothedTime) > 0.015) {
            video.currentTime = smoothedTime;
          }
        } else if (video.paused) {
          smoothedTime = video.currentTime;
          video.play().catch(() => {});
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden bg-[#F8FAFC]"
    >
      {/* Full-Bleed Crisp Video Base Layer */}
      <div
        ref={tiltRef}
        className="h-full w-full transition-transform duration-150 ease-out will-change-transform"
      >
        <video
          ref={videoRef}
          src={HERO_MEDIA.videoSrc}
          muted
          playsInline
          loop
          autoPlay
          preload="auto"
          style={{ filter: 'contrast(1.08) saturate(1.12)' }}
          className="h-full w-full object-cover object-center opacity-100"
        />
      </div>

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
