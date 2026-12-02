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

const VALID_MODES = ['dark', 'royal', 'grape'];
const normalizeMode = (m) => (VALID_MODES.includes(m) ? m : 'royal');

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