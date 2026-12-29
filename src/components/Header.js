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
          '&::after': { content: '""', position: 'absolute', left: 0, right: 0, bottom: -1, height: '1px', background: `linear-gradient(90deg,transparent,${t.gold},transparent)`, opacity: clear ? 0 : 0.8, transition: 'opacity .4s ease' },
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

          <IconButton sx={{ display: { md: 'none' }, color: t.goldLight, border: `1px solid ${t.gold}77`, borderRadius: 0, bgcolor: clear ? 'rgba(0,0,0,.25)' : 'transparent', backdropFilter: 'blur(6px)' }} onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        sx={{ zIndex: 1400 }}
        PaperProps={{
          sx: {
            width: { xs: '86%', sm: 380 }, bgcolor: t.deepBg, color: t.onDeep, backgroundImage: `radial-gradient(ellipse at 80% 0%, ${t.gold}22, transparent 55%), linear-gradient(180deg, ${t.deepBg}, ${t.deepBgAlt || t.deepBg})`,
            borderLeft: `1px solid ${t.gold}`, display: 'flex', flexDirection: 'column', overflowX: 'hidden',
          },
        }}
        slotProps={{ backdrop: { sx: { backdropFilter: 'blur(4px)', bgcolor: 'rgba(0,0,0,.6)' } } }}
      >
        {/* top: logo + close */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, pt: 2, pb: 1.5 }}>
          <Image src="/logo.png" alt={`${site.name} logo`} width={760} height={311} style={{ height: 46, width: 'auto' }} />
          <IconButton onClick={() => setOpen(false)} sx={{ color: t.goldLight, border: `1px solid ${t.gold}66`, '&:hover': { borderColor: t.gold, bgcolor: `${t.gold}1A` } }} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <Box aria-hidden sx={{ height: '1px', mx: 3, background: `linear-gradient(90deg,transparent,${t.gold},transparent)` }} />

        {/* links */}
        <Box sx={{ display: 'flex', flexDirection: 'column', px: 3, pt: 2.5, flex: 1 }}>
          <Box sx={{ fontSize: 10, letterSpacing: '.4em', textTransform: 'uppercase', color: t.goldLight, opacity: 0.8, mb: 1 }}>Menu</Box>
          {NAV.map((n, k) => {
            const on = active(n.href);
            return (
              <Box
                key={n.href}
                component={Link}
                href={n.href}
                onClick={() => setOpen(false)}
                sx={{
                  display: 'flex', alignItems: 'center', gap: 2, py: 2.1,
                  borderBottom: `1px solid ${t.deepLine}`, color: on ? t.goldLight : t.onDeep,
                  '&, &:hover, &:focus, &:visited': { textDecoration: 'none' },
                  transition: 'color .3s ease, padding-left .3s ease',
                  '&:hover': { color: t.goldLight, pl: 1 },
                  '&:hover .dm': { opacity: 1 },
                  '&:hover .ar': { opacity: 1, transform: 'translateX(0)' },
                }}
              >
                <Box component="span" sx={{ fontFamily: 'var(--font-lora), serif', fontSize: 14, color: 'transparent', WebkitTextStroke: `1px ${t.gold}`, minWidth: 26 }}>0{k + 1}</Box>
                <Box component="span" sx={{ fontFamily: 'var(--font-lora), serif', fontSize: 25, flex: 1, textDecoration: 'none' }}>{n.label}</Box>
                <Box className="dm" aria-hidden sx={{ width: 7, height: 7, bgcolor: t.gold, transform: 'rotate(45deg)', opacity: on ? 1 : 0, transition: 'opacity .3s ease' }} />
                <Box className="ar" component="span" aria-hidden sx={{ color: t.gold, opacity: 0, transform: 'translateX(-6px)', transition: 'all .3s ease' }}>→</Box>
              </Box>
            );
          })}
        </Box>

        {/* bottom: enquire + contact */}
        <Box sx={{ px: 3, pt: 2, pb: 3 }}>
          <GoldButton type="button" onClick={() => { setOpen(false); setEnqOpen(true); }} sx={{ width: '100%' }}>
            Enquire Now
          </GoldButton>
          <Box sx={{ mt: 2.5, textAlign: 'center', fontSize: 13, color: t.onDeepMuted, lineHeight: 1.9 }}>
            <Box component="a" href={`tel:${site.tel}`} sx={{ color: t.goldLight, letterSpacing: '.06em', '&, &:hover': { textDecoration: 'none' } }}>
              {site.phones && site.phones[0]}
            </Box>
            <Box>{site.locality}{site.region ? `, ${site.region}` : ''}</Box>
          </Box>
        </Box>
      </Drawer>
      <EnquiryDialog open={enqOpen} onClose={() => setEnqOpen(false)} />
    </>
  );
}