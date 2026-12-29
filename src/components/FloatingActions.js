'use client';
import { useEffect, useState } from 'react';
import { Fab, Stack, Box } from '@mui/material';
import { keyframes } from '@mui/system';
import WhatsApp from '@mui/icons-material/WhatsApp';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import { useSite } from './SiteProvider';
import { useThemeMode } from '@/theme/ThemeContext';
import { GOLD_BTN } from '@/theme/themes';
import { useT } from './ui';

const ring = keyframes`0%{transform:scale(1);opacity:.55}80%,100%{transform:scale(1.55);opacity:0}`;
const rise = keyframes`from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}`;

// All icons are always visible (no menu):
//  bottom right: WhatsApp, Call, theme toggle
//  bottom left : scroll arrow (down at the top of the page, up once scrolled)
// On mobile they sit above the fixed bottom bar.
export default function FloatingActions() {
  const t = useT();
  const site = useSite();
  const { mode, toggle } = useThemeMode();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onArrow = () =>
    window.scrollTo({ top: scrolled ? 0 : document.documentElement.scrollHeight, behavior: 'smooth' });

  const bottom = { xs: 82, md: 24 };
  const size = { xs: 50, md: 56 };
  const base = {
    width: size, height: size, minHeight: 0,
    boxShadow: '0 10px 26px rgba(0,0,0,.45)',
    transition: 'transform .35s ease, box-shadow .35s ease, background-color .35s ease',
    '&:hover': { transform: 'translateY(-4px) scale(1.06)' },
    '&:active': { transform: 'scale(.96)' },
    '& svg': { fontSize: { xs: 24, md: 26 } },
  };
  const dark = {
    ...base,
    bgcolor: t.deepBg, color: t.goldLight, border: `1px solid ${t.gold}`,
    '&:hover': { ...base['&:hover'], bgcolor: t.deepBg, boxShadow: `0 14px 30px rgba(0,0,0,.55), 0 0 0 4px ${t.gold}33` },
  };

  return (
    <>
      <Stack spacing={1.75} sx={{ position: 'fixed', right: { xs: 16, md: 24 }, bottom, zIndex: 1250, alignItems: 'center', animation: `${rise} .7s ease .6s both` }}>
        {/* WhatsApp with a soft pulsing ring */}
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: '#25D366', animation: `${ring} 2.6s ease-out infinite`, pointerEvents: 'none' }} />
          <Fab
            component="a" href={site.wa(`Hi ${site.name}!`)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
            sx={{ ...base, position: 'relative', bgcolor: '#25D366', color: '#fff', border: '2px solid rgba(255,255,255,.35)', '&:hover': { ...base['&:hover'], bgcolor: '#1ebe5b', boxShadow: '0 14px 30px rgba(37,211,102,.45)' } }}
          >
            <WhatsApp />
          </Fab>
        </Box>
        <Fab
          component="a" href={`tel:${site.tel}`} aria-label="Call us"
          sx={{ ...base, background: GOLD_BTN, color: '#0a0a0c', border: '1px solid rgba(255,255,255,.35)', '&:hover': { ...base['&:hover'], background: GOLD_BTN, boxShadow: `0 14px 30px ${t.gold}66` } }}
        >
          <PhoneOutlined />
        </Fab>
        {/* Shows the icon of the theme you will switch TO: dark now -> light icon, light now -> dark icon */}
        <Fab onClick={toggle} aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} sx={dark}>
          {mode === 'dark' ? <LightModeOutlined /> : <DarkModeOutlined />}
        </Fab>
      </Stack>

      <Fab
        onClick={onArrow} aria-label={scrolled ? 'Scroll to top' : 'Scroll to bottom'}
        sx={{ ...dark, position: 'fixed', left: { xs: 16, md: 24 }, bottom, zIndex: 1250, animation: `${rise} .7s ease .6s both` }}
      >
        {scrolled ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
      </Fab>
    </>
  );
}