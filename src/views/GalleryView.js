'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Box, Dialog, IconButton } from '@mui/material';
import { keyframes } from '@mui/system';
import PlayArrow from '@mui/icons-material/PlayArrow';
import Close from '@mui/icons-material/Close';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import { CATEGORIES } from '@/config/site';
import { useSite } from '@/components/SiteProvider';
import { useT, GoldText, Eyebrow, Photo, Overlay, GoldButton, Section } from '@/components/ui';

const FILTERS = ['All', ...CATEGORIES, 'Videos'];

const subtleZoom = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.07); }
  100% { transform: scale(1); }
`;
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(26px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const twinkle = keyframes`
  0%, 100% { opacity: .15; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1.25); }
`;
const pulse = keyframes`
  0% { transform: scale(1); opacity: .7; }
  100% { transform: scale(1.7); opacity: 0; }
`;
const marquee = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const SPARKS = [
  { l: '10%', tp: '24%', d: 0, s: 6 }, { l: '30%', tp: '72%', d: 1.1, s: 4 }, { l: '48%', tp: '18%', d: .5, s: 5 },
  { l: '66%', tp: '70%', d: 1.7, s: 6 }, { l: '82%', tp: '28%', d: .9, s: 4 }, { l: '92%', tp: '60%', d: 2.1, s: 5 },
];

export default function GalleryView({ items, isSample }) {
  const t = useT();
  const site = useSite();
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const matches = (x, f) => f === 'All' || (f === 'Videos' ? x.type === 'video' : x.category === f);
  const shown = items.filter((x) => matches(x, filter));
  const block = (e) => e.preventDefault();
  const h = 'var(--font-lora), serif';

  // lightbox navigation (design addition; only among the shown items)
  const idx = active ? shown.findIndex((x) => x.id === active.id) : -1;
  const go = (d) => { if (shown.length > 1 && idx >= 0) setActive(shown[(idx + d + shown.length) % shown.length]); };

  return (
    <Box sx={{ bgcolor: t.bg, color: t.text, overflowX: 'clip', width: '100%' }}>
      {/* ============ HERO ============ */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <Photo
          i={3}
          src="/hero-poster.jpg"
          priority
          sx={{
            minHeight: { xs: 440, md: 540 },
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center',
            px: 2.5, pt: { xs: 9, md: 12 }, pb: { xs: 10, md: 13 }, color: t.onDeep,
            '& img': { animation: `${subtleZoom} 22s ease-in-out infinite` },
          }}
        >
          <Overlay from=".6" to=".94" />
          {SPARKS.map((s, k) => (
            <Box key={k} sx={{ position: 'absolute', left: s.l, top: s.tp, width: s.s, height: s.s, borderRadius: '50%', bgcolor: t.goldLight, boxShadow: `0 0 12px 3px ${t.gold}`, zIndex: 1, pointerEvents: 'none', animation: `${twinkle} 3.4s ease-in-out ${s.d}s infinite` }} />
          ))}
          <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 900, mx: 'auto', animation: `${fadeUp} 1.1s ease both` }}>
            <Box sx={{ fontSize: 13, letterSpacing: '.25em', textTransform: 'uppercase', color: t.goldLight, mb: 1.5, fontFamily: h }}>
              <Box component={Link} href="/" sx={{ color: 'inherit', '&:hover': { textDecoration: 'underline' } }}>Home</Box> / Our Portfolio
            </Box>
            <Box component="h1" sx={{ fontFamily: h, fontWeight: 500, fontSize: { xs: 44, md: 82 }, lineHeight: 1.08, my: 2, overflowWrap: 'anywhere' }}>
              <GoldText onDeep sx={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.6))' }}>Event Gallery</GoldText>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 2.5 }}>
              <Box sx={{ width: { xs: 44, md: 80 }, height: 1, background: `linear-gradient(90deg,transparent,${t.gold})` }} />
              <Box sx={{ width: 9, height: 9, bgcolor: t.gold, transform: 'rotate(45deg)' }} />
              <Box sx={{ width: { xs: 44, md: 80 }, height: 1, background: `linear-gradient(270deg,transparent,${t.gold})` }} />
            </Box>
            <Box sx={{ maxWidth: 560, mx: 'auto', fontSize: { xs: 15.5, md: 18 }, color: 'rgba(255,255,255,0.92)', lineHeight: 1.7, textShadow: '0 1px 10px rgba(0,0,0,.65)' }}>
              Wedding, corporate and party events by {site.name} in {site.locality}.
            </Box>
          </Box>
          <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: { xs: 60, md: 100 }, zIndex: 1, pointerEvents: 'none', background: `linear-gradient(180deg, transparent, ${t.bg})` }} />
        </Photo>
      </Box>

      {/* ============ FILTERS ============ */}
      <Section sx={{ bgcolor: t.bg, pt: { xs: 1, md: 2 }, pb: { xs: 3, md: 4 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', textAlign: 'center' }}>
          <Eyebrow>Browse By Event</Eyebrow>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 1, md: 1.5 }, mt: 3 }}>
            {FILTERS.map((f) => {
              const on = filter === f;
              const n = items.filter((x) => matches(x, f)).length;
              return (
                <Box
                  key={f}
                  component="button"
                  onClick={() => setFilter(f)}
                  sx={{
                    cursor: 'pointer', font: 'inherit',
                    border: `1px solid ${on ? t.gold : t.line}`,
                    bgcolor: on ? t.gold : 'transparent',
                    color: on ? '#0a0a0c' : 'text.primary',
                    px: { xs: 2.25, md: 3.25 }, py: 1.2, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase',
                    transition: 'all .3s ease',
                    '&:hover': { borderColor: t.gold, transform: 'translateY(-2px)', boxShadow: on ? 'none' : `0 8px 20px rgba(0,0,0,.25)` },
                  }}
                >
                  {f}<Box component="span" sx={{ ml: 1, opacity: on ? .7 : .5, fontSize: 11 }}>{n}</Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Section>

      {/* ============ GOLD MARQUEE ============ */}
      <Box sx={{ overflow: 'hidden', py: 1.6, background: 'linear-gradient(90deg,#c79d2c,#e7c867 50%,#c79d2c)', color: '#2A1A06', borderTop: `1px solid ${t.gold}`, borderBottom: `1px solid ${t.gold}` }}>
        <Box sx={{ display: 'flex', width: 'max-content', animation: `${marquee} 38s linear infinite` }}>
          {[0, 1].map((r) => (
            <Box key={r} sx={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              {[...CATEGORIES, 'Moments', 'Celebrations'].map((c) => (
                <Box key={c + r} sx={{ display: 'flex', alignItems: 'center', fontFamily: h, fontSize: { xs: 14, md: 17 }, letterSpacing: '.18em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  <Box component="span" sx={{ px: { xs: 3, md: 5 } }}>{c}</Box>
                  <Box sx={{ width: 7, height: 7, bgcolor: '#2A1A06', transform: 'rotate(45deg)' }} />
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      {/* ============ GRID ============ */}
      <Section sx={{ bgcolor: t.bg, pt: { xs: 5, md: 8 } }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto' }}>
          {shown.length === 0 && (
            <Box sx={{ textAlign: 'center', color: 'text.secondary', py: 8, fontFamily: h, fontSize: 20 }}>
              No items in this category yet.
            </Box>
          )}
          <Box sx={{ columnCount: { xs: 2, md: 3 }, columnGap: { xs: 1.25, md: 2.5 } }}>
            {shown.map((x, k) => {
              const isVideo = x.type === 'video';
              const ratio = x.width && x.height ? `${x.width} / ${x.height}` : undefined;
              return (
                <Box
                  key={x.id}
                  component="figure"
                  onClick={() => !isSample && setActive(x)}
                  sx={{
                    m: 0, mb: { xs: 1.25, md: 2.5 }, breakInside: 'avoid', position: 'relative',
                    cursor: isSample ? 'default' : 'zoom-in',
                    animation: `${fadeUp} .8s ease ${(k % 9) * 70}ms both`,
                    boxShadow: '0 14px 34px rgba(0,0,0,.28)',
                    transition: 'transform .5s ease, box-shadow .5s ease',
                    '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 28px 56px rgba(0,0,0,.45)' },
                    '&:hover .frame': { opacity: 1, inset: { xs: 6, md: 12 } },
                    '&:hover .cap': { transform: 'translateY(0)', opacity: 1 },
                    '&:hover .shade': { opacity: 1 },
                    '&:hover .play': { transform: 'scale(1.1)', bgcolor: t.gold, color: '#2A1A06' },
                    '& .zoomwrap img': { transition: 'transform 1.2s cubic-bezier(.2,.7,.2,1)' },
                    '&:hover .zoomwrap img': { transform: 'scale(1.08)' },
                  }}
                >
                  <Box className="zoomwrap" sx={{ overflow: 'hidden', position: 'relative' }}>
                    {isVideo ? (
                      <Photo src={x.poster || undefined} i={x.img} alt={x.title} sx={{ aspectRatio: x.width && x.height ? `${x.width} / ${x.height}` : '16 / 10' }}>
                        <Box sx={{ position: 'absolute', left: '50%', top: '50%', width: 72, height: 72, m: '-36px', zIndex: 3 }}>
                          <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `1px solid ${t.goldLight}`, animation: `${pulse} 2.2s ease-out infinite` }} />
                          <Box className="play" sx={{ position: 'absolute', inset: 0, border: `1px solid ${t.goldLight}`, borderRadius: '50%', bgcolor: `${t.overlay}.6)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.goldLight, transition: 'all .4s ease' }}><PlayArrow /></Box>
                        </Box>
                      </Photo>
                    ) : (
                      <Photo i={x.img} src={x.thumb || undefined} alt={x.title} sx={{ height: isSample ? { xs: x.h * 0.6, md: x.h } : undefined, aspectRatio: isSample ? undefined : ratio || '4 / 3' }} />
                    )}
                  </Box>

                  {/* hover shade + inner gold frame */}
                  <Box className="shade" sx={{ position: 'absolute', inset: 0, opacity: 0, transition: 'opacity .5s ease', background: `linear-gradient(180deg, transparent 40%, ${t.overlay}.85))`, pointerEvents: 'none', zIndex: 1 }} />
                  <Box className="frame" sx={{ position: 'absolute', inset: { xs: 14, md: 22 }, border: `1px solid ${t.goldLight}`, opacity: 0, transition: 'all .5s ease', pointerEvents: 'none', zIndex: 2 }} />

                  {/* category pill */}
                  <Box sx={{ position: 'absolute', top: { xs: 8, md: 12 }, left: { xs: 8, md: 12 }, zIndex: 3, px: 1.4, py: .5, fontSize: { xs: 9, md: 10.5 }, letterSpacing: '.16em', textTransform: 'uppercase', color: t.goldLight, bgcolor: `${t.overlay}.72)`, backdropFilter: 'blur(6px)', border: `1px solid ${t.gold}55` }}>
                    {isVideo ? 'Video' : (x.category || 'Photo')}
                  </Box>

                  <Box
                    component="figcaption"
                    className="cap"
                    sx={{
                      position: 'absolute', left: 0, right: 0, bottom: 0, p: '40px 18px 14px',
                      background: `linear-gradient(transparent,${t.overlay}.9))`,
                      fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: t.goldLight, zIndex: 3,
                      transition: 'all .5s ease',
                      transform: { md: 'translateY(8px)' },
                    }}
                  >
                    {isSample ? x.category : x.title}
                  </Box>
                </Box>
              );
            })}
          </Box>
          {isSample && <Box sx={{ textAlign: 'center', mt: 6 }}><GoldButton outlined disabled>Sample gallery</GoldButton></Box>}
        </Box>
      </Section>

      {/* ============ CTA ============ */}
      <Section sx={{ bgcolor: t.deepBg, backgroundImage: `radial-gradient(circle at 50% 120%, rgba(201,161,59,.2), transparent 60%), linear-gradient(180deg, ${t.deepBg}, ${t.deepBgAlt || t.deepBg})`, color: t.onDeep, textAlign: 'center', borderTop: `1px solid ${t.deepLine || t.line}` }}>
        <Box sx={{ maxWidth: 760, mx: 'auto' }}>
          <Eyebrow onDeep>Your Story Next</Eyebrow>
          <Box component="h2" sx={{ fontFamily: h, fontWeight: 500, fontSize: { xs: 30, md: 46 }, lineHeight: 1.2, my: 2.5, overflowWrap: 'anywhere' }}><GoldText onDeep>Dreaming of an event like these?</GoldText></Box>
          <Box sx={{ color: t.onDeepMuted, lineHeight: 1.8, mb: 4, fontSize: { xs: 15, md: 16.5 } }}>
            Let&apos;s create something just as beautiful for you. Tell us your idea and we&apos;ll take it from there.
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
            <GoldButton component={Link} href="/contact">Plan My Event</GoldButton>
            <GoldButton outlined component={Link} href="/our-works">View Our Works</GoldButton>
          </Box>
        </Box>
      </Section>

      {/* Lightbox (protected: no right-click, no download button) */}
      <Dialog
        open={!!active}
        onClose={() => setActive(null)}
        maxWidth="lg"
        fullWidth
        slotProps={{ backdrop: { sx: { backdropFilter: 'blur(6px)', bgcolor: `${t.overlay}.88)` } } }}
        PaperProps={{ sx: { bgcolor: t.deepBg, backgroundImage: 'none', m: { xs: 1, md: 4 }, border: `1px solid ${t.gold}`, boxShadow: '0 40px 100px rgba(0,0,0,.6)', overflow: 'hidden' } }}
      >
        <IconButton onClick={() => setActive(null)} sx={{ position: 'absolute', right: 8, top: 8, color: t.goldLight, zIndex: 3, bgcolor: `${t.overlay}.6)`, '&:hover': { bgcolor: t.gold, color: '#2A1A06' } }} aria-label="Close"><Close /></IconButton>
        {active && shown.length > 1 && (
          <>
            <IconButton onClick={() => go(-1)} sx={{ position: 'absolute', left: 8, top: '45%', color: t.goldLight, zIndex: 3, bgcolor: `${t.overlay}.6)`, '&:hover': { bgcolor: t.gold, color: '#2A1A06' } }} aria-label="Previous"><ChevronLeft /></IconButton>
            <IconButton onClick={() => go(1)} sx={{ position: 'absolute', right: 8, top: '45%', color: t.goldLight, zIndex: 3, bgcolor: `${t.overlay}.6)`, '&:hover': { bgcolor: t.gold, color: '#2A1A06' } }} aria-label="Next"><ChevronRight /></IconButton>
          </>
        )}
        {active && active.type === 'photo' && (
          <img key={active.id} src={active.src} alt={active.title} draggable={false} onContextMenu={block} style={{ width: '100%', maxHeight: '82vh', objectFit: 'contain', display: 'block', userSelect: 'none' }} />
        )}
        {active && active.type === 'video' && (
          <video key={active.id} src={active.src} controls autoPlay playsInline controlsList="nodownload noplaybackrate" disablePictureInPicture onContextMenu={block} style={{ width: '100%', maxHeight: '82vh', display: 'block', background: '#000' }} />
        )}
        {active && (
          <Box sx={{ px: 3, py: 1.6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, borderTop: `1px solid ${t.deepLine || t.line}`, color: t.goldLight, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase' }}>
            <Box sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{active.title}</Box>
            {idx >= 0 && <Box sx={{ opacity: .7, flexShrink: 0 }}>{idx + 1} / {shown.length}</Box>}
          </Box>
        )}
      </Dialog>
    </Box>
  );
}