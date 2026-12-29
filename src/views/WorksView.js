'use client';
import Link from 'next/link';
import { Box } from '@mui/material';
import { keyframes } from '@mui/system';
import { useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import EnquiryDialog from '@/components/EnquiryDialog';
import { useT, GoldText, SectionTitle, Photo, Overlay, GoldButton, Section } from '@/components/ui';

const zoom = keyframes`
  0%   { transform: scale(1); }
  50%  { transform: scale(1.07); }
  100% { transform: scale(1); }
`;
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const HERO_IMG = '/hero-poster.jpg';
const STEPS = [
  ['Consult', 'We listen to your vision.'],
  ['Design', 'Concepts, moodboards, budgets.'],
  ['Execute', 'Flawless on-site delivery.'],
  ['Celebrate', 'You enjoy every moment.'],
];

export default function WorksView({ works }) {
  const t = useT();
  const site = useSite();
  const [enq, setEnq] = useState(null);
  const [enqAny, setEnqAny] = useState(false);

  return (
    <Box sx={{ bgcolor: t.bg, color: t.text, overflowX: 'clip', width: '100%' }}>
      {/* Hero */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <Photo
          i={4}
          src={HERO_IMG}
          priority
          sx={{
            minHeight: { xs: 380, md: 460 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            px: 2.5,
            pt: { xs: 6, md: 7 },
            pb: { xs: 11, md: 14 },   // more room below than above, so the text sits high
            color: t.onDeep,
            '& img': { animation: `${zoom} 24s ease-in-out infinite` },
          }}
        >
          <Overlay from=".55" to=".9" />
          <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 960, mx: 'auto', animation: `${fadeUp} 1s ease both` }}>
            <Box sx={{ fontSize: 13, letterSpacing: '.25em', textTransform: 'uppercase', color: t.goldLight, mb: 1.5, fontFamily: 'var(--font-lora), serif' }}>
              <Box component={Link} href="/" sx={{ color: 'inherit', '&:hover': { textDecoration: 'underline' } }}>Home</Box> / Our Works
            </Box>
            <Box
              component="h1"
              sx={{ fontFamily: 'var(--font-lora), serif', fontWeight: 500, fontSize: { xs: 34, md: 60 }, lineHeight: 1.15, my: 2 }}
            >
              <GoldText onDeep sx={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.6)) drop-shadow(0 6px 20px rgba(0,0,0,.6))' }}>
                Crafted for Every Occasion
              </GoldText>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, my: 2.5 }}>
              <Box sx={{ width: 60, height: '1px', background: `linear-gradient(90deg,transparent,${t.gold})` }} />
              <Box sx={{ width: 8, height: 8, bgcolor: t.gold, transform: 'rotate(45deg)' }} />
              <Box sx={{ width: 60, height: '1px', background: `linear-gradient(270deg,transparent,${t.gold})` }} />
            </Box>
            <Box sx={{ maxWidth: 620, mx: 'auto', fontSize: { xs: 15, md: 17 }, color: '#fff', lineHeight: 1.7, textShadow: '0 1px 3px rgba(0,0,0,.8), 0 2px 16px rgba(0,0,0,.6)' }}>
              Event management services in {site.locality}, from intimate gatherings to grand productions.
            </Box>
          </Box>
          <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 2, zIndex: 2, background: `linear-gradient(90deg,transparent,${t.gold},${t.goldLight},${t.gold},transparent)` }} />
        </Photo>
      </Box>

      {/* Works */}
      <Section sx={{ pt: { xs: 8, md: 14 }, bgcolor: t.bg }}>
        <Box sx={{ maxWidth: 1240, mx: 'auto', width: '100%' }}>
        {works.map((w, k) => (
          <Box
            key={w.id}
            id={w.slug || undefined}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0,1fr)', md: k % 2 ? 'minmax(0,1fr) minmax(0,1.1fr)' : 'minmax(0,1.1fr) minmax(0,1fr)' },
              gap: { xs: 5, md: 12 },
              alignItems: 'center',
              mb: { xs: 9, md: 16 },
              scrollMarginTop: 100,
              '& > *': { minWidth: 0 },
            }}
          >
            <Box
              sx={{
                order: { md: k % 2 ? 2 : 0 },
                position: 'relative',
                '&::before': { content: '""', position: 'absolute', inset: { xs: '-10px 10px 10px -10px', md: '-18px 18px 18px -18px' }, border: `1px solid ${t.gold}`, transition: 'inset .5s ease', pointerEvents: 'none' },
                '&:hover::before': { inset: { md: '-10px 10px 10px -10px' } },
                mx: { xs: '10px', md: 0 },
              }}
            >
              <Photo
                i={w.img}
                src={w.src}
                alt={`${w.title} by ${site.name}, ${site.locality}`}
                sx={{
                  width: '100%',
                  aspectRatio: { xs: '4 / 3', md: '5 / 5.4' },
                  boxShadow: '0 24px 50px rgba(0,0,0,.35)',
                  '& img': { transition: 'transform 1s ease' },
                  '&:hover > img': { transform: 'scale(1.06)' },
                }}
              />
            </Box>
            <Box sx={{ overflowWrap: 'anywhere' }}>
              <Box sx={{ fontFamily: 'var(--font-lora), serif', fontSize: { xs: 44, md: 64 }, lineHeight: 1, color: 'transparent', WebkitTextStroke: `1px ${t.gold}` }}>
                0{k + 1}
              </Box>
              <Box component="h2" sx={{ fontFamily: 'var(--font-lora), serif', fontWeight: 500, fontSize: { xs: 30, md: 40 }, my: 1.5 }}>
                <GoldText>{w.title}</GoldText>
              </Box>
              <Box sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{w.text}</Box>
              {w.points.length > 0 && (
                <Box component="ul" sx={{ listStyle: 'none', p: 0, my: 2.5, color: 'text.secondary' }}>
                  {w.points.map((x) => (
                    <Box
                      component="li"
                      key={x}
                      sx={{
                        py: 0.75, pl: 3.5, position: 'relative',
                        '&::before': { content: '""', position: 'absolute', left: 4, top: 17, width: 8, height: 8, bgcolor: t.gold, transform: 'rotate(45deg)' },
                      }}
                    >
                      {x}
                    </Box>
                  ))}
                </Box>
              )}
              <GoldButton
                outlined
                type="button"
                onClick={() => setEnq(w.title)}
                sx={{ mt: 1.5 }}
              >
                Enquire about this →
              </GoldButton>
            </Box>
          </Box>
        ))}
        </Box>
      </Section>

      {/* Process (deep band) */}
      <Section sx={{ bgcolor: t.deepBg, backgroundImage: `linear-gradient(180deg, ${t.deepBg}, ${t.deepBgAlt || t.deepBg})`, color: t.onDeep }}>
        <SectionTitle eyebrow="How We Work" title="Our Process" onDeep />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', md: 'repeat(4,minmax(0,1fr))' }, gap: { xs: 2, md: 3 }, maxWidth: 1240, mx: 'auto', textAlign: 'center' }}>
          {STEPS.map(([a, b], k) => (
            <Box
              key={a}
              sx={{
                p: { xs: 2.5, md: 4 },
                border: `1px solid ${t.deepLine}`,
                bgcolor: `${t.overlay}.35)`,
                transition: 'transform .4s ease, border-color .4s ease',
                '&:hover': { transform: 'translateY(-6px)', borderColor: t.gold },
              }}
            >
              <Box sx={{ width: 64, height: 64, border: `1px solid ${t.gold}`, borderRadius: '50%', mx: 'auto', mb: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-lora), serif', fontSize: 24, color: t.goldLight }}>
                {k + 1}
              </Box>
              <Box component="h3" sx={{ fontFamily: 'var(--font-lora), serif', fontSize: 20 }}>
                <GoldText onDeep>{a}</GoldText>
              </Box>
              <Box sx={{ color: t.onDeepMuted, fontSize: 14, mt: 1 }}>{b}</Box>
            </Box>
          ))}
        </Box>
      </Section>

      {/* CTA */}
      <Section sx={{ bgcolor: t.bg }}>
        <Box
          sx={{
            border: `1px solid ${t.gold}`,
            py: { xs: 6, md: 9 },
            px: 2.5,
            textAlign: 'center',
            background: 'radial-gradient(circle at 50% 0,rgba(201,161,59,.16),transparent 65%)',
          }}
        >
          <Box component="h2" sx={{ fontFamily: 'var(--font-lora), serif', fontWeight: 500, fontSize: { xs: 26, md: 40 }, mb: 3 }}>
            <GoldText>Planning an event? Let’s talk.</GoldText>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <GoldButton type="button" onClick={() => setEnqAny(true)}>
              Enquire Now
            </GoldButton>
            <GoldButton outlined component={Link} href="/contact">Contact Us</GoldButton>
          </Box>
        </Box>
      </Section>
      <EnquiryDialog open={Boolean(enq)} onClose={() => setEnq(null)} eventType={enq || undefined} />
      <EnquiryDialog open={enqAny} onClose={() => setEnqAny(false)} types={works.map((w) => w.title)} />
    </Box>
  );
}