'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Box } from '@mui/material';
import { keyframes } from '@mui/system';
import StarBorder from '@mui/icons-material/StarBorder';
import VerifiedUserOutlined from '@mui/icons-material/VerifiedUserOutlined';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import { useSite } from '@/components/SiteProvider';
import { useT, GoldText, Eyebrow, SectionTitle, Photo, Overlay, GoldButton, Section } from '@/components/ui';

const subtleZoom = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.07); }
  100% { transform: scale(1); }
`;
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const twinkle = keyframes`
  0%, 100% { opacity: .15; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1.25); }
`;
const floaty = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;
const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const ICONS = [StarBorder, VerifiedUserOutlined, FavoriteBorder];
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
const SPARKS = [
  { l: '12%', tp: '22%', d: 0, s: 6 }, { l: '27%', tp: '70%', d: 1.1, s: 4 }, { l: '44%', tp: '16%', d: .5, s: 5 },
  { l: '63%', tp: '74%', d: 1.7, s: 6 }, { l: '78%', tp: '26%', d: .9, s: 4 }, { l: '90%', tp: '58%', d: 2.1, s: 5 },
];

/* Scroll reveal: content fades up when it enters the screen */
function Reveal({ children, delay = 0, sx }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    const safety = setTimeout(() => setOn(true), 2500);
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

/* Counts up numbers like "500+" or "10,000" when visible; any other text shows as is */
function CountUp({ value }) {
  const str = String(value ?? '');
  const m = str.match(/^(\D*?)(\d[\d,]*)(.*)$/);
  const target = m ? parseInt(m[2].replace(/,/g, ''), 10) : 0;
  const [n, setN] = useState(target);
  const ref = useRef(null);
  useEffect(() => {
    if (!m || typeof IntersectionObserver === 'undefined') return;
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const run = (now) => {
        const p = Math.min((now - t0) / 1500, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(run);
      };
      setN(0);
      raf = requestAnimationFrame(run);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [str]);
  if (!m) return <span>{str}</span>;
  const shown = m[2].includes(',') ? n.toLocaleString('en-IN') : String(n);
  return <span ref={ref}>{m[1]}{shown}{m[3]}</span>;
}

export default function AboutView({ content, team }) {
  const t = useT();
  const site = useSite();
  const a = content.about;
  const intro = a.introImage ? content.images[a.introImage] : null;
  const h = 'var(--font-lora), serif';

  return (
    <Box sx={{ bgcolor: t.bg, color: t.text, overflowX: 'clip', width: '100%' }}>
      {/* ============ HERO ============ */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <Photo
          i={4}
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=85"
          priority
          sx={{
            minHeight: { xs: 480, md: 600 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            px: 2.5,
            pt: { xs: 10, md: 13 },
            pb: { xs: 11, md: 14 },
            color: t.onDeep,
            '& img': { animation: `${subtleZoom} 22s ease-in-out infinite` },
          }}
        >
          <Overlay from=".6" to=".94" />
          {/* gold sparkles */}
          {SPARKS.map((s, k) => (
            <Box key={k} sx={{ position: 'absolute', left: s.l, top: s.tp, width: s.s, height: s.s, borderRadius: '50%', bgcolor: t.goldLight, boxShadow: `0 0 12px 3px ${t.gold}`, zIndex: 1, pointerEvents: 'none', animation: `${twinkle} 3.4s ease-in-out ${s.d}s infinite` }} />
          ))}
          <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 960, mx: 'auto', animation: `${fadeUp} 1.1s ease both` }}>
            <Box sx={{ fontSize: 13, letterSpacing: '.25em', textTransform: 'uppercase', color: t.goldLight, mb: 1.5, fontFamily: h }}>
              <Box component={Link} href="/" sx={{ color: 'inherit', '&:hover': { textDecoration: 'underline' } }}>Home</Box> / About Us
            </Box>
            <Box component="h1" sx={{ fontFamily: h, fontWeight: 500, fontSize: { xs: 36, md: 68 }, lineHeight: 1.12, my: 2, overflowWrap: 'anywhere' }}>
              <GoldText onDeep sx={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))' }}>Crafting Unforgettable Experiences</GoldText>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 2.5 }}>
              <Box sx={{ width: { xs: 44, md: 80 }, height: 1, background: `linear-gradient(90deg,transparent,${t.gold})` }} />
              <Box sx={{ width: 9, height: 9, bgcolor: t.gold, transform: 'rotate(45deg)' }} />
              <Box sx={{ width: { xs: 44, md: 80 }, height: 1, background: `linear-gradient(270deg,transparent,${t.gold})` }} />
            </Box>
            <Box sx={{ maxWidth: 640, mx: 'auto', fontSize: { xs: 15.5, md: 18 }, color: 'rgba(255,255,255,0.92)', lineHeight: 1.7, textShadow: '0 1px 10px rgba(0,0,0,.65)' }}>
              Discover the story and team behind premium celebrations in {site.locality}.
            </Box>
          </Box>
          {/* soft blend into the page */}
          <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: { xs: 70, md: 110 }, zIndex: 1, pointerEvents: 'none', background: `linear-gradient(180deg, transparent, ${t.bg})` }} />
        </Photo>
      </Box>

      {/* ============ INTRO ============ */}
      <Section sx={{ bgcolor: t.bg, pt: { xs: 3, md: 5 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1.1fr) minmax(0,1fr)' }, gap: { xs: 7, md: 10 }, alignItems: 'center' }}>
          <Reveal>
            <Eyebrow>About Us</Eyebrow>
            <Box component="h2" sx={{ fontFamily: h, fontWeight: 500, fontSize: { xs: 32, md: 54 }, lineHeight: 1.15, my: 3, overflowWrap: 'anywhere' }}><GoldText>{a.introTitle}</GoldText></Box>
            <Box sx={{ color: 'text.secondary', maxWidth: 540, mb: 4.5, lineHeight: 1.85, fontSize: { xs: 15.5, md: 16.5 } }}>{a.introText}</Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <GoldButton component={Link} href="/contact">Get In Touch</GoldButton>
              <GoldButton outlined component={Link} href="/our-works">See Our Works</GoldButton>
            </Box>
          </Reveal>

          <Reveal delay={150} sx={{ position: 'relative', maxWidth: { xs: 440, md: 'none' }, width: '100%', mx: 'auto' }}>
            {/* decorative offset frame */}
            <Box sx={{ position: 'absolute', inset: { xs: '14px -10px -14px 10px', md: '22px -22px -22px 22px' }, border: `1px solid ${t.line}`, borderRadius: { xs: '220px 220px 0 0', md: '440px 440px 0 0' }, zIndex: 0 }} />
            <Box sx={{ position: 'relative', zIndex: 1, border: `1px solid ${t.gold}`, p: 1.75, borderRadius: { xs: '220px 220px 0 0', md: '440px 440px 0 0' }, bgcolor: t.bg, boxShadow: '0 34px 70px rgba(0,0,0,.4)' }}>
              <Photo
                i={0}
                src={intro?.src || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'}
                alt={intro?.title || `${site.name} event decoration`}
                priority
                sx={{ height: { xs: 420, md: 640 }, borderRadius: { xs: '210px 210px 0 0', md: '430px 430px 0 0' } }}
              />
            </Box>
            {/* friendly floating badge */}
            <Box sx={{ position: 'absolute', zIndex: 2, left: { xs: 4, md: -30 }, bottom: { xs: 18, md: 46 }, width: { xs: 112, md: 132 }, height: { xs: 112, md: 132 }, animation: `${floaty} 5s ease-in-out infinite` }}>
              <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px dashed ${t.gold}`, animation: `${spin} 30s linear infinite` }} />
              <Box sx={{ position: 'absolute', inset: 8, borderRadius: '50%', background: t.gradient || t.gold, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#2A1A06', boxShadow: '0 12px 30px rgba(0,0,0,.4)', px: 1 }}>
                <FavoriteBorder sx={{ fontSize: 22 }} />
                <Box sx={{ fontFamily: h, fontSize: { xs: 11.5, md: 13 }, lineHeight: 1.25, mt: .5, fontWeight: 600 }}>Made with love in {site.locality}</Box>
              </Box>
            </Box>
          </Reveal>
        </Box>
      </Section>

      {/* ============ STORY ============ */}
      <Section sx={{ bgcolor: t.paper, borderTop: `1px solid ${t.line}`, borderBottom: `1px solid ${t.line}`, position: 'relative' }}>
        <Box aria-hidden sx={{ position: 'absolute', top: { xs: 10, md: 20 }, left: { xs: 12, md: '6%' }, fontFamily: h, fontSize: { xs: 150, md: 260 }, lineHeight: 1, color: t.gold, opacity: .1, pointerEvents: 'none', userSelect: 'none' }}>“</Box>
        <Box sx={{ position: 'relative', maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) minmax(0,1.2fr)' }, gap: { xs: 4, md: 8 }, alignItems: 'start' }}>
          <Reveal>
            <Eyebrow>Our Story</Eyebrow>
            <Box component="h2" sx={{ fontFamily: h, fontWeight: 500, fontSize: { xs: 30, md: 44 }, lineHeight: 1.2, mt: 1.75, overflowWrap: 'anywhere' }}><GoldText>{a.storyTitle}</GoldText></Box>
            <Box sx={{ width: 70, height: 2, mt: 3, background: `linear-gradient(90deg,${t.gold},transparent)` }} />
          </Reveal>
          <Reveal delay={120}>
            <Box
              sx={{
                color: 'text.secondary', columnCount: { md: 2 }, columnGap: 5, whiteSpace: 'pre-line', lineHeight: 1.9, fontSize: { xs: 15.5, md: 16 },
                '&::first-letter': { fontFamily: h, fontSize: '3.6em', float: 'left', lineHeight: .85, pr: 1.2, pt: .5, color: t.goldText },
              }}
            >
              {a.storyText}
            </Box>
          </Reveal>
        </Box>
      </Section>

      {/* ============ STATS ============ */}
      {a.stats.length > 0 && (
        <Section sx={{ py: { xs: 6, md: 9 }, bgcolor: t.deepBg, backgroundImage: `radial-gradient(circle at 50% 0%, rgba(201,161,59,.16), transparent 60%), linear-gradient(180deg, ${t.deepBg}, ${t.deepBgAlt || t.deepBg})`, color: t.onDeep }}>
          <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', md: `repeat(${Math.min(a.stats.length, 4)},minmax(0,1fr))` }, gap: { xs: 2, md: 3 } }}>
            {a.stats.map((s, k) => (
              <Reveal key={s.label} delay={k * 100}>
                <Box
                  sx={{
                    textAlign: 'center', py: { xs: 3, md: 4.5 }, px: 1.5, height: '100%',
                    border: `1px solid ${t.deepLine || t.line}`, bgcolor: `${t.overlay}.35)`,
                    transition: 'transform .4s ease, border-color .4s ease, box-shadow .4s ease',
                    '&:hover': { transform: 'translateY(-6px)', borderColor: t.gold, boxShadow: `0 18px 40px rgba(0,0,0,.35), 0 0 0 1px ${t.gold}` },
                  }}
                >
                  <Box sx={{ fontFamily: h, fontSize: { xs: 36, md: 56 }, lineHeight: 1.1 }}><GoldText onDeep><CountUp value={s.value} /></GoldText></Box>
                  <Box sx={{ width: 28, height: 1, bgcolor: t.gold, mx: 'auto', my: 1.5 }} />
                  <Eyebrow onDeep sx={{ letterSpacing: '.2em' }}>{s.label}</Eyebrow>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Section>
      )}

      {/* ============ VALUES ============ */}
      {a.values.length > 0 && (
        <Section sx={{ bgcolor: t.bg }}>
          <SectionTitle eyebrow="What Drives Us" title="Our Values" />
          <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(3,minmax(0,1fr))' }, gap: 4 }}>
            {a.values.map((v, k) => {
              const Icon = ICONS[k % ICONS.length];
              return (
                <Reveal key={v.title} delay={k * 120}>
                  <Box
                    sx={{
                      position: 'relative', overflow: 'hidden', height: '100%',
                      bgcolor: t.card, border: `1px solid ${t.line}`, borderTop: `2px solid ${t.gold}`, p: { xs: '36px 26px', md: '44px 34px' },
                      transition: 'transform .45s ease, box-shadow .45s ease, border-color .45s ease',
                      '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 28px 56px rgba(0,0,0,.35)', borderColor: t.gold },
                      '&:hover .ic': { bgcolor: t.gold, color: '#2A1A06', transform: 'rotate(-8deg) scale(1.05)' },
                    }}
                  >
                    <Box aria-hidden sx={{ position: 'absolute', top: 6, right: 18, fontFamily: h, fontSize: 84, lineHeight: 1, color: t.gold, opacity: .1, userSelect: 'none' }}>{String(k + 1).padStart(2, '0')}</Box>
                    <Box className="ic" sx={{ width: 64, height: 64, borderRadius: '50%', border: `1px solid ${t.gold}`, color: t.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .45s ease' }}>
                      <Icon sx={{ fontSize: 30 }} />
                    </Box>
                    <Box component="h3" sx={{ fontFamily: h, fontSize: 25, mt: 3, mb: 1.5 }}><GoldText>{v.title}</GoldText></Box>
                    <Box sx={{ color: 'text.secondary', fontSize: 14.5, lineHeight: 1.85 }}>{v.text}</Box>
                  </Box>
                </Reveal>
              );
            })}
          </Box>
        </Section>
      )}

      {/* ============ TEAM ============ */}
      {team.length > 0 && (
        <Section sx={{ bgcolor: t.paper, borderTop: `1px solid ${t.line}` }}>
          <SectionTitle eyebrow="The People" title="Meet Our Team" />
          <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2,minmax(0,1fr))', md: `repeat(${Math.min(team.length, 4)},minmax(0,1fr))` }, gap: 3.5 }}>
            {team.map((m, k) => (
              <Reveal key={m.id} delay={k * 100}>
                <Box
                  sx={{
                    textAlign: 'center', height: '100%', bgcolor: t.card, border: `1px solid ${t.line}`, p: { xs: '34px 22px', md: '40px 24px' },
                    transition: 'transform .45s ease, box-shadow .45s ease, border-color .45s ease',
                    '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 24px 50px rgba(0,0,0,.32)', borderColor: t.gold },
                    '&:hover .ring': { transform: 'scale(1.06)', boxShadow: `0 0 0 6px ${t.overlay}.35), 0 0 28px ${t.gold}55` },
                  }}
                >
                  <Box className="ring" sx={{ width: 170, height: 170, borderRadius: '50%', border: `1px solid ${t.gold}`, p: 1, mx: 'auto', mb: 2.5, transition: 'all .45s ease' }}>
                    {m.photo ? (
                      <Photo src={m.photo} alt={`${m.name}, ${m.role || 'team member'} at ${site.name}`} sx={{ height: '100%', borderRadius: '50%' }} />
                    ) : (
                      <Box sx={{ height: '100%', borderRadius: '50%', bgcolor: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: h, fontSize: 44 }}><GoldText>{initials(m.name)}</GoldText></Box>
                    )}
                  </Box>
                  <Box component="h3" sx={{ fontFamily: h, fontSize: 21 }}>{m.name}</Box>
                  {m.role && <Eyebrow sx={{ letterSpacing: '.2em', mt: 0.75 }}>{m.role}</Eyebrow>}
                  {m.bio && <Box sx={{ color: 'text.secondary', fontSize: 14, mt: 1.75, maxWidth: 280, mx: 'auto', lineHeight: 1.75 }}>{m.bio}</Box>}
                </Box>
              </Reveal>
            ))}
          </Box>
        </Section>
      )}

      {/* ============ FRIENDLY CTA ============ */}
      <Section sx={{ bgcolor: t.deepBg, backgroundImage: `radial-gradient(circle at 50% 120%, rgba(201,161,59,.2), transparent 60%), linear-gradient(180deg, ${t.deepBg}, ${t.deepBgAlt || t.deepBg})`, color: t.onDeep, textAlign: 'center', borderTop: `1px solid ${t.deepLine || t.line}` }}>
        <Reveal sx={{ maxWidth: 760, mx: 'auto' }}>
          <Eyebrow onDeep>Let&apos;s Celebrate Together</Eyebrow>
          <Box component="h2" sx={{ fontFamily: h, fontWeight: 500, fontSize: { xs: 30, md: 46 }, lineHeight: 1.2, my: 2.5, overflowWrap: 'anywhere' }}><GoldText onDeep>Have a celebration in mind?</GoldText></Box>
          <Box sx={{ color: t.onDeepMuted, lineHeight: 1.8, mb: 4, fontSize: { xs: 15, md: 16.5 } }}>
            Tell us about your day, big or small. We&apos;ll listen, plan and take care of every detail, so you can enjoy every moment.
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
            <GoldButton component={Link} href="/contact">Plan My Event</GoldButton>
            <GoldButton outlined component={Link} href="/our-works">View Our Works</GoldButton>
          </Box>
        </Reveal>
      </Section>
    </Box>
  );
}