'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Box } from '@mui/material';
import { keyframes } from '@mui/system';
import { useSite } from '@/components/SiteProvider';
import Testimonials from '@/components/Testimonials';
import HeroVideo from '@/components/HeroVideo';
import { useT, GoldText, Eyebrow, SectionTitle, Photo, GoldButton, Section } from '@/components/ui';

const marquee = keyframes`
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
`;

const floaty = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
const twinkle = keyframes`
  0%, 100% { opacity: .15; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1.25); }
`;
const SPARKS = [
  { l: '8%', tp: '22%', d: 0, s: 6 }, { l: '22%', tp: '78%', d: 1.1, s: 4 }, { l: '40%', tp: '12%', d: .5, s: 5 },
  { l: '70%', tp: '82%', d: 1.7, s: 6 }, { l: '86%', tp: '24%', d: .9, s: 4 }, { l: '94%', tp: '66%', d: 2.1, s: 5 },
];

/* Scroll reveal: content fades up when it enters the screen */
function Reveal({ children, delay = 0, sx }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    const safety = setTimeout(() => setOn(true), 3000);
    return () => { io.disconnect(); clearTimeout(safety); };
  }, []);
  return (
    <Box
      ref={ref}
      sx={{
        opacity: on ? 1 : 0,
        transform: on ? 'none' : 'translateY(28px)',
        transition: `opacity .9s ease ${delay}ms, transform .9s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

const STRIP = ['Weddings', 'Corporate', 'Parties', 'Launches'];
const BAND = 'WEDDINGS ◆ CORPORATE EVENTS ◆ BIRTHDAYS ◆ STAGE & DECOR ◆ SOUND & LIGHTING ◆ BRAND LAUNCHES ◆ ';
const SPANS = [
  { gridColumn: { md: 'span 2' }, gridRow: { md: 'span 2' } }, {}, {}, { gridColumn: { md: 'span 2' } }, {}, {}, {},
];
const SAMPLE_MOSAIC = [8, 9, 10, 11, 12, 13, 14];

// Optional: content.home.heroVideo / heroPoster can override these from the admin later.
const DEFAULT_VIDEO = '/hero.mp4';
const DEFAULT_POSTER = '/hero-poster.jpg';
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=85';

export default function HomeView({ works, featured, content, testimonials }) {
  const t = useT();
  const site = useSite();
  const hc = content.home;
  const im = (id) => (id ? content.images[id] : null);
  const mosaic = featured
    ? featured.slice(0, 7).map((m) => ({ key: m.id, src: m.thumb, alt: `${m.title} - ${site.name}, ${site.locality}` }))
    : SAMPLE_MOSAIC.map((i) => ({ key: i, i, alt: `Event gallery photo by ${site.name}` }));

  return (
    <Box sx={{ bgcolor: t.bg, color: t.text, overflowX: 'clip', width: '100%' }}>
      {/* Hero: video opens the doors, shows every event type, then glides to the works list */}
      <HeroVideo
        videoSrc={hc.heroVideo || DEFAULT_VIDEO}
        poster={hc.heroPoster || DEFAULT_POSTER}
        fallbackImage={im(hc.heroImage)?.src || FALLBACK_IMG}
        targetId="works"
        strip={
          <Box
            sx={{
              display: { xs: 'none', md: 'grid' },
              gridTemplateColumns: 'repeat(4,1fr)',
              pr: { md: 11 }, // keep clear of the floating WhatsApp / call / theme buttons
              mb: '3px',
              borderTop: `1px solid ${t.deepLine}`,
              bgcolor: `${t.overlay}.6)`,
              backdropFilter: 'blur(6px)',
            }}
          >
            {STRIP.map((s) => (
              <Box
                key={s}
                sx={{
                  py: { xs: 1.5, md: 2.5 },
                  textAlign: 'center',
                  fontFamily: 'var(--font-lora), serif',
                  letterSpacing: '.14em',
                  fontSize: { xs: 11, md: 14 },
                  textTransform: 'uppercase',
                  color: t.goldLight,
                  borderRight: `1px solid ${t.deepLine}`,
                }}
              >
                {s}
              </Box>
            ))}
          </Box>
        }
      >
        {({ full }) => (
        <>
        {full && <Eyebrow onDeep>Premium Event Management · {site.locality}</Eyebrow>}
        <Box
          component="h1"
          sx={{
            fontFamily: 'var(--font-lora), serif',
            fontWeight: 500,
            fontSize: full ? { xs: 30, md: 60 } : { xs: 24, md: 40 },
            transition: 'font-size .6s ease',
            lineHeight: 1.15,
            maxWidth: 940,
            mx: 'auto',
            my: { xs: 1.5, md: 2.5 },
          }}
        >
          <GoldText onDeep sx={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.65)) drop-shadow(0 6px 22px rgba(0,0,0,.7))' }}>{site.tagline}</GoldText>
        </Box>
        {full && <Box
          sx={{
            maxWidth: 600, mx: 'auto', mb: { xs: 2.5, md: 3.5 },
            fontSize: { xs: 14, md: 17 }, color: '#fff',
            textShadow: '0 1px 3px rgba(0,0,0,.8), 0 2px 16px rgba(0,0,0,.7)',
            display: { xs: '-webkit-box', md: 'block' }, WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}
        >
          Weddings, corporate gatherings and grand celebrations in {site.locality}, {site.region}, designed and delivered with elegance.
        </Box>}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <GoldButton component={Link} href="/our-works">Our Works</GoldButton>
          <GoldButton outlined onDeep component={Link} href="/contact">Contact Us</GoldButton>
        </Box>
        </>
        )}
      </HeroVideo>

      {/* Gold band (scrolling) */}
      <Box
        sx={{
          background: 'linear-gradient(90deg,#a67c1f,#f1d98a,#a67c1f)',
          color: '#0a0a0c',
          fontFamily: 'var(--font-lora), serif',
          fontSize: { xs: 14, md: 18 },
          letterSpacing: '.22em',
          py: 1.75,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,.35)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ display: 'inline-block', animation: `${marquee} 40s linear infinite`, '&:hover': { animationPlayState: 'paused' } }}>
          {BAND}{BAND}{BAND}{BAND}
        </Box>
      </Box>

      {/* Works: the hero glides here when the video ends */}
      <Box id="works" sx={{ scrollMarginTop: { xs: 56, md: 72 }, bgcolor: t.bg, position: 'relative', overflow: 'hidden' }}>
        <Box aria-hidden sx={{ position: 'absolute', top: -120, left: '50%', width: 900, height: 500, ml: '-450px', background: 'radial-gradient(ellipse, rgba(201,161,59,.12), transparent 65%)', pointerEvents: 'none' }} />
        <Section sx={{ bgcolor: 'transparent', position: 'relative' }}>
          <Reveal><SectionTitle eyebrow="What We Do" title="Our Works" /></Reveal>
          <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(3,minmax(0,1fr))' }, gap: { xs: 3, md: 4 } }}>
            {works.slice(0, 3).map((w, k) => (
              <Reveal key={w.id} delay={k * 140} sx={{ mt: { md: k === 1 ? 8 : 0 } }}>
                <Photo
                  i={w.img}
                  src={w.src}
                  alt={`${w.title} by ${site.name}, event management in ${site.locality}`}
                  sx={{
                    minHeight: { xs: 440, md: 560 },
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    p: 4,
                    border: `1px solid ${t.deepLine}`,
                    color: t.onDeep,
                    boxShadow: '0 20px 44px rgba(0,0,0,.3)',
                    transition: 'transform .5s ease, box-shadow .5s ease, border-color .5s',
                    '& img': { transition: 'transform 1.4s cubic-bezier(.2,.7,.2,1)' },
                    '&:hover': { transform: 'translateY(-10px)', borderColor: t.gold, boxShadow: '0 32px 64px rgba(0,0,0,.5)' },
                    '&:hover img': { transform: 'scale(1.08)' },
                    '&:hover .wframe': { opacity: 1, inset: 12 },
                    '&:hover .arr': { transform: 'translateX(8px)' },
                  }}
                >
                  <Box sx={{ position: 'absolute', inset: 0, background: `linear-gradient(transparent 35%,${t.overlay}.86))` }} />
                  <Box className="wframe" sx={{ position: 'absolute', inset: 22, border: `1px solid ${t.goldLight}`, opacity: 0, transition: 'all .5s ease', pointerEvents: 'none', zIndex: 1 }} />
                  <Box sx={{ position: 'relative', zIndex: 2 }}>
                    <Box sx={{ fontFamily: 'var(--font-lora), serif', fontSize: 72, lineHeight: 1, color: 'transparent', WebkitTextStroke: `1px ${t.gold}` }}>
                      0{k + 1}
                    </Box>
                    <Box sx={{ width: 44, height: 2, background: `linear-gradient(90deg,${t.gold},transparent)`, my: 1.5 }} />
                    <Box component="h3" sx={{ fontFamily: 'var(--font-lora), serif', fontSize: 28, fontWeight: 500, mb: 1 }}>
                      <GoldText onDeep>{w.title}</GoldText>
                    </Box>
                    <Box sx={{ color: t.onDeepMuted, fontSize: 14, lineHeight: 1.7 }}>
                      {w.text.length > 78 ? `${w.text.slice(0, 78)}…` : w.text}
                    </Box>
                    <Box
                      component={Link}
                      href="/our-works"
                      sx={{ display: 'inline-block', mt: 2.5, fontSize: 12, letterSpacing: '.3em', textTransform: 'uppercase', color: t.goldLight }}
                    >
                      Explore <Box component="span" className="arr" sx={{ display: 'inline-block', transition: 'transform .4s ease' }}>→</Box>
                    </Box>
                  </Box>
                </Photo>
              </Reveal>
            ))}
          </Box>
          <Reveal sx={{ textAlign: 'center', mt: 8 }}>
            <GoldButton outlined component={Link} href="/our-works">View All Works</GoldButton>
          </Reveal>
        </Section>
      </Box>

      {/* About teaser */}
      <Section sx={{ bgcolor: t.paper, borderTop: `1px solid ${t.line}`, borderBottom: `1px solid ${t.line}`, overflow: 'hidden' }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) minmax(0,1fr)' }, gap: { xs: 9, md: 12 }, alignItems: 'center' }}>
          <Reveal>
            <Box sx={{ position: 'relative', mb: { xs: 6, md: 0 }, mx: { xs: 2, md: 0 }, '&::before': { content: '""', position: 'absolute', inset: '-18px 18px 18px -18px', border: `1px solid ${t.gold}` } }}>
              <Photo i={0} src={im(hc.aboutImage1)?.src || undefined} alt={im(hc.aboutImage1)?.title || `Event decoration by ${site.name}`} sx={{ height: { xs: 380, md: 600 }, boxShadow: '0 30px 60px rgba(0,0,0,.4)' }} />
              <Photo
                i={6}
                src={im(hc.aboutImage2)?.src || undefined}
                alt={im(hc.aboutImage2)?.title || `Event setup by ${site.name}`}
                sx={{
                  position: 'absolute',
                  right: { xs: -8, md: -40 },
                  bottom: -50,
                  width: { xs: 150, md: 250 },
                  height: { xs: 190, md: 300 },
                  border: `8px solid ${t.paper}`,
                  boxShadow: '0 18px 40px rgba(0,0,0,.4)',
                }}
              />
              {/* floating badge */}
              <Box sx={{ position: 'absolute', top: { xs: -30, md: -34 }, left: { xs: -10, md: -44 }, width: { xs: 104, md: 124 }, height: { xs: 104, md: 124 }, zIndex: 3, animation: `${floaty} 5s ease-in-out infinite` }}>
                <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px dashed ${t.gold}`, animation: `${spin} 30s linear infinite` }} />
                <Box sx={{ position: 'absolute', inset: 8, borderRadius: '50%', background: t.gradient || t.gold, color: '#2A1A06', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'var(--font-lora), serif', fontWeight: 600, fontSize: { xs: 12, md: 14 }, lineHeight: 1.25, letterSpacing: '.06em', boxShadow: '0 12px 30px rgba(0,0,0,.4)' }}>
                  Premium<br />Events
                </Box>
              </Box>
            </Box>
          </Reveal>
          <Reveal delay={150}>
            <Eyebrow>About Us</Eyebrow>
            <Box component="h2" sx={{ fontFamily: 'var(--font-lora), serif', fontWeight: 500, fontSize: { xs: 30, md: 46 }, lineHeight: 1.2, my: 2.5, overflowWrap: 'anywhere' }}>
              <GoldText>{hc.aboutTitle}</GoldText>
            </Box>
            <Box sx={{ color: 'text.secondary', lineHeight: 1.85 }}>{hc.aboutText}</Box>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, my: 3, color: 'text.secondary' }}>
              {hc.aboutPoints.map((x) => (
                <Box
                  component="li"
                  key={x}
                  sx={{
                    py: 1.1, pl: 3.5, position: 'relative', borderBottom: `1px solid ${t.line}`,
                    transition: 'padding-left .35s ease, color .35s ease',
                    '&:hover': { pl: 4.5, color: t.text },
                    '&::before': { content: '""', position: 'absolute', left: 4, top: 20, width: 8, height: 8, bgcolor: t.gold, transform: 'rotate(45deg)' },
                  }}
                >
                  {x}
                </Box>
              ))}
            </Box>
            <GoldButton outlined component={Link} href="/about">Our Story</GoldButton>
          </Reveal>
        </Box>
      </Section>

      {/* Featured gallery (deep band) */}
      <Section sx={{ bgcolor: t.deepBg, backgroundImage: `radial-gradient(circle at 50% 0%, rgba(201,161,59,.14), transparent 55%), linear-gradient(180deg, ${t.deepBg}, ${t.deepBgAlt || t.deepBg})`, color: t.onDeep }}>
        <Reveal><SectionTitle eyebrow="Moments" title="Featured Gallery" onDeep /></Reveal>
        <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', md: 'repeat(4,minmax(0,1fr))' }, gridAutoRows: { xs: 170, md: 250 }, gap: { xs: 1, md: 1.75 } }}>
          {mosaic.map((m, k) => (
            <Photo
              key={m.key}
              i={m.i}
              src={m.src}
              alt={m.alt}
              sx={{
                ...(SPANS[k] || {}),
                boxShadow: '0 12px 30px rgba(0,0,0,.35)',
                transition: 'transform .5s ease, filter .5s ease, box-shadow .5s ease',
                '& img': { transition: 'transform 1.2s cubic-bezier(.2,.7,.2,1)' },
                '&:hover': { transform: 'scale(1.025)', filter: 'brightness(1.1)', zIndex: 1, boxShadow: '0 26px 56px rgba(0,0,0,.55)' },
                '&:hover img': { transform: 'scale(1.08)' },
                '&:hover .gframe': { opacity: 1, inset: 8 },
              }}
            >
              <Box className="gframe" sx={{ position: 'absolute', inset: 16, border: `1px solid ${t.goldLight}`, opacity: 0, transition: 'all .5s ease', pointerEvents: 'none', zIndex: 2 }} />
            </Photo>
          ))}
        </Box>
        <Reveal sx={{ textAlign: 'center', mt: 7 }}>
          <GoldButton outlined onDeep component={Link} href="/gallery">Open Gallery</GoldButton>
        </Reveal>
      </Section>

      <Testimonials items={testimonials} />

      {/* CTA (deep band) */}
      <Section sx={{ bgcolor: t.deepBg, color: t.onDeep, position: 'relative', overflow: 'hidden', borderTop: `1px solid ${t.deepLine}` }}>
        <Reveal sx={{ maxWidth: 1240, mx: 'auto' }}>
          <Box
            sx={{
              position: 'relative',
              border: `1px solid ${t.gold}`,
              py: { xs: 7, md: 11.5 },
              px: 2.5,
              textAlign: 'center',
              background: 'radial-gradient(circle at 50% 0,rgba(201,161,59,.22),transparent 65%)',
              boxShadow: '0 30px 70px rgba(0,0,0,.4), inset 0 0 80px rgba(201,161,59,.06)',
            }}
          >
            {/* inner frame + corner diamonds */}
            <Box aria-hidden sx={{ position: 'absolute', inset: { xs: 8, md: 14 }, border: `1px solid ${t.deepLine}`, pointerEvents: 'none' }} />
            {[{ top: -5, left: -5 }, { top: -5, right: -5 }, { bottom: -5, left: -5 }, { bottom: -5, right: -5 }].map((p, k) => (
              <Box key={k} aria-hidden sx={{ position: 'absolute', width: 10, height: 10, bgcolor: t.gold, transform: 'rotate(45deg)', ...p }} />
            ))}
            {SPARKS.map((s, k) => (
              <Box key={k} aria-hidden sx={{ position: 'absolute', left: s.l, top: s.tp, width: s.s, height: s.s, borderRadius: '50%', bgcolor: t.goldLight, boxShadow: `0 0 12px 3px ${t.gold}`, pointerEvents: 'none', animation: `${twinkle} 3.4s ease-in-out ${s.d}s infinite` }} />
            ))}
            <Box sx={{ position: 'relative' }}>
              <Eyebrow onDeep>Book Your Date</Eyebrow>
              <Box component="h2" sx={{ fontFamily: 'var(--font-lora), serif', fontWeight: 500, fontSize: { xs: 29, md: 52 }, lineHeight: 1.15, my: 2.5, maxWidth: 860, mx: 'auto', overflowWrap: 'anywhere' }}>
                <GoldText onDeep sx={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.5))' }}>Let’s Create Your Unforgettable Moment</GoldText>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 3 }}>
                <Box sx={{ width: 60, height: 1, background: `linear-gradient(90deg,transparent,${t.gold})` }} />
                <Box sx={{ width: 8, height: 8, bgcolor: t.gold, transform: 'rotate(45deg)' }} />
                <Box sx={{ width: 60, height: 1, background: `linear-gradient(270deg,transparent,${t.gold})` }} />
              </Box>
              <Box sx={{ color: t.onDeepMuted, mb: 4, fontSize: { xs: 15, md: 17 }, letterSpacing: '.04em' }}>{site.phones.join('  |  ')}</Box>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <GoldButton component="a" href={site.wa(`Hi ${site.name}, I would like to enquire about an event.`)} target="_blank" rel="noopener">
                  Enquire Now
                </GoldButton>
                <GoldButton outlined onDeep component="a" href={`tel:${site.tel}`}>Call Us</GoldButton>
              </Box>
            </Box>
          </Box>
        </Reveal>
      </Section>
    </Box>
  );
}