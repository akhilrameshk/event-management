'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Box } from '@mui/material';
import { keyframes } from '@mui/system';
import { useT } from '@/components/ui';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const pillIn = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// Scene labels, synced with /public/hero.mp4 (door -> wedding -> birthday -> corporate -> party)
const SCENES = [
  { from: 3.0, label: 'Weddings' },
  { from: 8.4, label: 'Birthdays' },
  { from: 11.2, label: 'Corporate Events' },
  { from: 14.2, label: 'Parties' },
];
const TEXT_AT = 3.2; // seconds; headline fades in once the camera is inside the hall
const SCROLL_DELAY = 4000; // ms the finished hero text stays on screen (reading time) before gliding down

export default function HeroVideo({ videoSrc, poster, fallbackImage, targetId, children, strip }) {
  const t = useT();
  const vref = useRef(null);
  const interacted = useRef(false);
  const rootRef = useRef(null);
  const away = useRef(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(18);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);

  const scrollToTarget = useCallback(() => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [targetId]);

  // Autoplay (muted). If blocked or reduced-motion, show the poster + content immediately.
  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setFailed(true); return; }
    const p = v.play();
    if (p && p.catch) p.catch(() => setFailed(true));
  }, []);

  // Every time the visitor comes back to the top, the intro plays again from the start.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        const r = entry.intersectionRatio;
        if (r < 0.15) { away.current = true; return; }
        if (r >= 0.6 && away.current) {
          away.current = false;
          const v = vref.current;
          if (!v || failed) return;
          v.currentTime = 0;
          setTime(0);
          setEnded(false);
          interacted.current = false;
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        }
      },
      { threshold: [0, 0.15, 0.6, 1] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [failed]);

  // Any manual interaction cancels the one-time auto scroll.
  useEffect(() => {
    const stop = () => { interacted.current = true; };
    const evs = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    evs.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, stop));
  }, []);

  // When the video ends, glide once to the first event list.
  useEffect(() => {
    if (!ended) return undefined;
    const id = setTimeout(() => {
      if (!interacted.current && window.scrollY < 80) scrollToTarget();
    }, SCROLL_DELAY);
    return () => clearTimeout(id);
  }, [ended, scrollToTarget]);

  const scene = [...SCENES].reverse().find((s) => time >= s.from);
  const showText = failed || ended || time >= TEXT_AT;
  const showFull = failed || ended;
  const pct = dur ? Math.min(100, (time / dur) * 100) : 0;

  return (
    <Box
      ref={rootRef}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: { xs: 'calc(100svh - 64px)', md: '100vh' },
        minHeight: { xs: 560, md: 640 },
        bgcolor: '#140c08',
        color: t.onDeep,
      }}
    >
      {/* Fallback / poster image */}
      <Box
        sx={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${failed && fallbackImage ? fallbackImage : poster})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}
      />

      {!failed && (
        <Box
          component="video"
          ref={vref}
          src={videoSrc}
          poster={poster}
          muted
          playsInline
          autoPlay
          preload="auto"
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 18)}
          onEnded={() => setEnded(true)}
          onError={() => setFailed(true)}
          onContextMenu={(e) => e.preventDefault()}
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
        />
      )}

      {/* Readability gradients: light on top (scene stays visible), deeper at the bottom for text */}
      <Box
        sx={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `linear-gradient(180deg, ${t.overlay}.45) 0%, ${t.overlay}.0) 26%, ${t.overlay}.0) 38%, ${t.overlay}.55) 70%, ${t.overlay}.92) 100%)`,
          opacity: showText ? 1 : 0.55,
          transition: 'opacity 1.2s ease',
        }}
      />

      {/* Extra dimming once the full text is on screen, so it is always readable */}
      <Box
        sx={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          bgcolor: `${t.overlay}.45)`,
          opacity: showFull ? 1 : 0,
          transition: 'opacity 1.2s ease',
        }}
      />

      {/* Scene label pill */}
      {!failed && !ended && scene && (
        <Box
          key={scene.label}
          sx={{
            position: 'absolute', top: { xs: 88, md: 110 }, left: '50%',
            transform: 'translateX(-50%)', zIndex: 3, whiteSpace: 'nowrap',
            px: 3, py: 0.9, borderRadius: 99,
            border: `1px solid ${t.gold}`,
            bgcolor: `${t.overlay}.55)`, backdropFilter: 'blur(6px)',
            fontFamily: 'var(--font-lora), serif', letterSpacing: '.28em',
            textTransform: 'uppercase', fontSize: { xs: 11, md: 13 }, color: t.goldLight,
            animation: `${pillIn} .7s ease both`,
          }}
        >
          ◆ {scene.label}
        </Box>
      )}

      {/* Headline + CTAs: normal flow, so it can never collide with the strip */}
      <Box
        sx={{
          position: 'relative', zIndex: 2, flex: 1, minHeight: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: { xs: 'center', md: showFull ? 'center' : 'flex-end' },
          textAlign: 'center', width: '100%',
          px: { xs: 2.5, md: 6 },
          pt: { xs: '84px', md: '120px' }, // clears the header
          pb: showFull ? { xs: '40px', md: 4 } : { xs: '56px', md: 6 }, // mobile: centred, nudged slightly up
          opacity: showText ? 1 : 0, pointerEvents: showText ? 'auto' : 'none',
          animation: showText ? `${fadeUp} 1.1s ease both` : 'none',
        }}
      >
        <Box
          sx={{
            position: 'relative', width: '100%', maxWidth: 960,
            '&::before': {
              content: '""', position: 'absolute', zIndex: -1, inset: { xs: '-28px -16px', md: '-48px -90px' },
              background: `radial-gradient(ellipse at center, ${t.overlay}.72) 0%, ${t.overlay}.5) 45%, ${t.overlay}.0) 75%)`,
              pointerEvents: 'none',
            },
          }}
        >
          {typeof children === 'function' ? children({ full: showFull }) : children}
        </Box>
      </Box>

      {/* Category strip */}
      <Box sx={{ position: 'relative', zIndex: 3 }}>{strip}</Box>

      {/* Video progress */}
      {!failed && (
        <Box sx={{ position: 'absolute', left: 0, bottom: 0, height: 3, width: '100%', zIndex: 4, bgcolor: 'rgba(255,255,255,.08)' }}>
          <Box sx={{ height: '100%', width: `${pct}%`, bgcolor: t.gold, transition: 'width .3s linear' }} />
        </Box>
      )}
    </Box>
  );
}