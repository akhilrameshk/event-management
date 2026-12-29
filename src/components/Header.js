'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AppBar, Toolbar, Box, Button, IconButton, Drawer } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { NAV } from '@/config/site';
import { useSite } from './SiteProvider';
import EnquiryDialog from './EnquiryDialog';
import { useT, GoldButton } from './ui';

export default function Header() {
  const t = useT();
  const site = useSite();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [enqOpen, setEnqOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = path === '/';
  const active = (h) => (h === '/' ? path === '/' : path.startsWith(h));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path]);

  // Home: floats transparent over the hero video, turns solid once scrolled. Other pages: solid, sticky.
  const clear = isHome && !scrolled;

  return (
    <>
      <AppBar
        position={isHome ? 'fixed' : 'sticky'}
        elevation={0}
        sx={{
          color: t.onDeep,
          backgroundImage: clear ? 'linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,0))' : 'none',
          bgcolor: clear ? 'transparent' : t.headerBg,
          backdropFilter: clear ? 'none' : 'blur(12px)',
          borderBottom: `1px solid ${clear ? 'transparent' : t.deepLine}`,
          boxShadow: clear ? 'none' : '0 6px 24px rgba(0,0,0,.18)',
          transition: 'background-color .4s ease, border-color .4s ease, box-shadow .4s ease',
        }}
      >
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            px: { xs: 2, md: 9 },
            minHeight: { xs: clear ? 68 : 60, md: clear ? 88 : 76 },
            transition: 'min-height .4s ease',
          }}
        >
          <Link href="/" aria-label="Elegant Events home">
            <Image
              src="/logo.png"
              alt={`${site.name} logo`}
              width={760}
              height={311}
              priority
              style={{ height: clear ? 64 : 54, width: 'auto', display: 'block', transition: 'height .4s ease' }}
            />
          </Link>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 4.5 }}>
            {NAV.map((n) => (
              <Button
                key={n.href}
                component={Link}
                href={n.href}
                sx={{
                  p: 0, minWidth: 0, borderRadius: 0, fontSize: 12, letterSpacing: '.18em',
                  color: active(n.href) ? t.goldLight : t.onDeep,
                  borderBottom: active(n.href) ? `1px solid ${t.gold}` : '1px solid transparent',
                  textShadow: clear ? '0 1px 10px rgba(0,0,0,.6)' : 'none',
                  '&:hover': { color: t.goldLight, background: 'transparent' },
                }}
              >
                {n.label}
              </Button>
            ))}
            <GoldButton type="button" onClick={() => setEnqOpen(true)}>
              Enquire Now
            </GoldButton>
          </Box>

          <IconButton sx={{ display: { md: 'none' }, color: t.goldLight }} onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: '80%', bgcolor: t.deepBg, color: t.onDeep, p: 3, backgroundImage: 'none' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setOpen(false)} sx={{ color: t.goldLight }} aria-label="Close menu"><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', mt: 2 }}>
          {NAV.map((n) => (
            <Box
              key={n.href}
              component={Link}
              href={n.href}
              onClick={() => setOpen(false)}
              sx={{ fontFamily: 'var(--font-lora), serif', fontSize: 26, py: 2, borderBottom: `1px solid ${t.deepLine}`, color: active(n.href) ? t.goldLight : t.onDeep }}
            >
              {n.label}
            </Box>
          ))}
        </Box>
        <GoldButton type="button" onClick={() => { setOpen(false); setEnqOpen(true); }} sx={{ mt: 4 }}>
          Enquire Now
        </GoldButton>
      </Drawer>
      <EnquiryDialog open={enqOpen} onClose={() => setEnqOpen(false)} />
    </>
  );
}