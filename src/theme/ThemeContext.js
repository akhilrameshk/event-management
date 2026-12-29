'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { buildTheme, THEME_NAMES } from './themes';

const Ctx = createContext({
  mode: 'royal',
  setMode: () => {},
  toggle: () => {},
  ready: false,
});

export const useThemeMode = () => useContext(Ctx);

const VALID_MODES = ['dark', 'royal'];
const normalizeMode = (m) => (VALID_MODES.includes(m) ? m : 'royal');
const BROWSER_COLOR = { dark: '#0B0907', royal: '#34101C' };

// The default comes from Admin > Settings > Default theme. A visitor's own choice is remembered in the browser.
export default function AppThemeProvider({ children, defaultMode = 'royal' }) {
  const [mode, setModeState] = useState(() => normalizeMode(defaultMode));
  const [ready, setReady] = useState(false); // true once the visitor's saved theme has been applied

  useEffect(() => {
    const saved = localStorage.getItem('ee-theme');
    if (saved && VALID_MODES.includes(saved)) {
      setModeState(saved);
    }
    setReady(true);
  }, []);

  // Keep <html data-theme> (loader + first-paint colours) and the browser bar colour in sync.
  // Wait until the saved theme has been applied: before that, `mode` is only the admin default and would
  // overwrite the correct data-theme set by the inline script in layout.js (this caused the loader to flash the wrong colour).
  useEffect(() => {
    if (!ready) return;
    document.documentElement.setAttribute('data-theme', mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', BROWSER_COLOR[mode] || BROWSER_COLOR.royal);
  }, [mode, ready]);

  const setMode = (nextMode) => {
    const normalized = normalizeMode(nextMode);
    setModeState(normalized);
    localStorage.setItem('ee-theme', normalized);
  };

  const toggle = () => {
    setModeState((m) => {
      const order = THEME_NAMES?.length ? THEME_NAMES : VALID_MODES;
      const idx = order.indexOf(m);
      const next = order[(idx + 1) % order.length] || 'royal';
      localStorage.setItem('ee-theme', next);
      return next;
    });
  };

  const theme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <Ctx.Provider value={{ mode, setMode, toggle, ready }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </Ctx.Provider>
  );
}