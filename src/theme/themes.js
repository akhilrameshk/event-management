import { createTheme } from '@mui/material/styles';

const tokens = {
  // നേർത്ത പാട പോലത്തെ സോഫ്റ്റ് ടോൺ (കടുത്ത ബ്ലാക്ക് / ഡാർക്ക് ബാക്ക്ഗ്രൗണ്ട് ഒഴിവാക്കി)
  dark: {
    mode: 'light',
    bg: '#F4F1EC',
    paper: '#EAE5DC',
    text: '#23201E',
    muted: '#635C54',
    line: 'rgba(184,137,43,.32)',
    gold: '#B8892B',
    goldText: '#8A6414',
    goldLight: '#F1D98A',
    headerBg: 'rgba(42,39,45,.92)',
    footerBg: '#EAE5DC',
    deepBg: '#3A3540',
    deepLine: 'rgba(212,175,55,.32)',
    onDeep: '#F8EEDD',
    onDeepMuted: '#E6D9C0',
    overlay: 'rgba(58,53,64,',
    gradient: 'linear-gradient(135deg,#7A5A14,#B8892B 50%,#6E500F)',
    gradientOnDeep: 'linear-gradient(135deg,#F6E3A1,#D4AF37 50%,#9A7424)',
    card: '#FAF8F5',
  },

  // രണ്ടാമത്തെ കളർ (Royal / Wine): നേർത്ത വൈൻ-ഐവറി പാട പോലെ (താഴത്തേക്ക് ഡാർക്ക് ബ്ലാക്ക് ഇല്ല)
  royal: {
    mode: 'light',
    bg: '#FCF9F7',
    paper: '#F4ECEF',
    text: '#2B1B24',
    muted: '#6C5562',
    line: 'rgba(138,44,68,.25)',
    gold: '#B8892B',
    goldText: '#8A6414',
    goldLight: '#F1D98A',
    headerBg: 'rgba(90,24,39,.94)',
    footerBg: '#F4ECEF',
    deepBg: '#5A1827',
    deepLine: 'rgba(241,217,138,.35)',
    onDeep: '#F8EEDD',
    onDeepMuted: '#E6D4DC',
    overlay: 'rgba(90,24,39,',
    gradient: 'linear-gradient(135deg,#7A5A14,#B8892B 50%,#6E500F)',
    gradientOnDeep: 'linear-gradient(135deg,#F6E3A1,#D4AF37 50%,#9A7424)',
    card: '#FFFFFF',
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
      h1: heading,
      h2: heading,
      h3: heading,
      h4: heading,
      h5: heading,
    },
    custom: t,
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            letterSpacing: '.18em',
            fontSize: 12,
            fontWeight: 500,
            padding: '14px 34px',
          },
        },
      },
    },
  });
}