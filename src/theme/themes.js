import { createTheme } from '@mui/material/styles';

// dark  : fully dark (warm black + gold).
// royal : whole page in deep wine burgundy + gold + cream, tuned to the hero video.
const tokens = {
  // Dark: truly dark, warm black + gold (whole page dark)
  dark: {
    mode: 'dark',
    bg: '#0B0907',
    paper: '#15110D',
    text: '#F3E9D6',
    muted: '#B9AA92',
    line: 'rgba(212,175,55,.30)',
    gold: '#C9A13B',
    goldText: '#E3C774',      // readable gold on dark surfaces
    goldLight: '#F1D98A',
    headerBg: 'rgba(8,6,5,.92)',
    footerBg: '#070504',
    deepBg: '#120E0A',
    deepBgAlt: '#1C150E',
    deepLine: 'rgba(212,175,55,.32)',
    onDeep: '#F8EEDD',
    onDeepMuted: '#D9CBB0',
    overlay: 'rgba(8,6,5,',
    gradient: 'linear-gradient(135deg,#F6E3A1,#D4AF37 50%,#B8892B)',   // light gold: this theme has no light surfaces
    gradientOnDeep: 'linear-gradient(135deg,#F6E3A1,#D4AF37 50%,#9A7424)',
    card: '#17120D',
  },

  // Royal Burgundy: whole page in deep wine (the video's red carpet) + gold + cream
  royal: {
    mode: 'dark',
    bg: '#34101C',
    paper: '#431826',
    text: '#F8EEDD',
    muted: '#E0C9D0',
    line: 'rgba(241,217,138,.30)',
    gold: '#C9A13B',
    goldText: '#EBD28A',
    goldLight: '#F1D98A',
    headerBg: 'rgba(52,16,28,.96)',
    footerBg: '#260A12',
    deepBg: '#2C0D17',
    deepBgAlt: '#3A1220',
    deepLine: 'rgba(241,217,138,.38)',
    onDeep: '#F8EEDD',
    onDeepMuted: '#E8D3D9',
    overlay: 'rgba(44,13,23,',
    gradient: 'linear-gradient(135deg,#F6E3A1,#D4AF37 50%,#B8892B)',
    gradientOnDeep: 'linear-gradient(135deg,#F6E3A1,#D4AF37 50%,#9A7424)',
    card: '#431826',
  },
};

export const THEME_NAMES = Object.keys(tokens);
export const GOLD_BTN = 'linear-gradient(135deg,#f1d98a,#d4af37 55%,#a67c1f)';

export function buildTheme(name) {
  const t = tokens[name] || tokens.royal;
  const heading = { fontFamily: 'var(--font-lora), serif', fontWeight: 500, lineHeight: 1.15 };
  return createTheme({
    palette: {
      mode: t.mode,
      primary: { main: t.gold },
      background: { default: t.bg, paper: t.paper },
      text: { primary: t.text, secondary: t.muted },
    },
    shape: { borderRadius: 0 },
    typography: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeightRegular: 300,
      h1: heading, h2: heading, h3: heading, h4: heading, h5: heading,
    },
    custom: t,
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 0, letterSpacing: '.18em', fontSize: 12, fontWeight: 500, padding: '14px 34px' },
        },
      },
    },
  });
}