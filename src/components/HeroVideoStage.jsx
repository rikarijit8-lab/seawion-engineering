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
      {/* Full-Bleed Seamless Video Base Layer Contained in Hero */}
      <div
        ref={tiltRef}
        className="video-vignette-mask h-full w-full transition-transform duration-150 ease-out will-change-transform"
      >
        <video
          ref={videoRef}
          src={HERO_MEDIA.videoSrc}
          muted
          playsInline
          loop
          autoPlay
          preload="auto"
          className="h-full w-full object-cover object-center opacity-90"
        />
      </div>

      {/* Left-to-Right White Gradient Scrim for Daylight Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/82 to-transparent lg:via-[#F8FAFC]/64" />
      {/* Smooth Bottom Fade (70% -> 100% #F8FAFC) to eliminate any hard horizontal seam */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(248,250,252,0.25) 0%, transparent 25%, transparent 68%, #F8FAFC 100%)',
        }}
      />
    </div>
  );
}
