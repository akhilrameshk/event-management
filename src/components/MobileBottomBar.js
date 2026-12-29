'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box } from '@mui/material';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import PhotoLibraryOutlined from '@mui/icons-material/PhotoLibraryOutlined';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import MailOutline from '@mui/icons-material/MailOutline';
import { useT } from './ui';

const ITEMS = [
  { label: 'Home', href: '/', Icon: HomeOutlined },
  { label: 'Gallery', href: '/gallery', Icon: PhotoLibraryOutlined },
  { label: 'Works', href: '/our-works', Icon: AutoAwesomeOutlined },
  { label: 'Contact', href: '/contact', Icon: MailOutline },
];

// Fixed footer bar, shown on mobile only (below the md breakpoint).
export default function MobileBottomBar() {
  const t = useT();
  const path = usePathname();
  return (
    <Box
      component="nav"
      aria-label="Quick navigation"
      sx={{
        display: { xs: 'flex', md: 'none' }, position: 'fixed', left: 0, right: 0, bottom: 0, height: 66, zIndex: 1300,
        bgcolor: t.deepBg, backgroundImage: `linear-gradient(180deg, ${t.overlay}.0), ${t.overlay}.35))`,
        borderTop: `1px solid ${t.gold}`, boxShadow: '0 -10px 30px rgba(0,0,0,.45)',
        justifyContent: 'space-around', alignItems: 'stretch', pb: 'env(safe-area-inset-bottom)',
        '&::before': { content: '""', position: 'absolute', top: -1, left: '12%', right: '12%', height: '1px', background: `linear-gradient(90deg,transparent,${t.goldLight},transparent)` },
      }}
    >
      {ITEMS.map(({ label, href, Icon }) => {
        const on = href === '/' ? path === '/' : path.startsWith(href);
        return (
          <Box
            key={href}
            component={Link}
            href={href}
            aria-current={on ? 'page' : undefined}
            sx={{
              position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '3px',
              fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase',
              '&, &:hover, &:focus, &:visited, &:active': { textDecoration: 'none' },
              '& *': { textDecoration: 'none' },
              color: on ? t.goldLight : t.onDeepMuted,               transition: 'color .3s ease',
              '&:active': { transform: 'scale(.95)' },
            }}
          >
            <Icon sx={{ fontSize: 24 }} />
            <Box component="span" sx={{ textDecoration: 'none' }}>{label}</Box>
          </Box>
        );
      })}
    </Box>
  );
}