'use client';
import { useEffect, useState } from 'react';
import { Box, Dialog, IconButton, MenuItem, TextField } from '@mui/material';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { useSite } from '@/components/SiteProvider';
import { DEFAULT_WORKS } from '@/config/site';
import { useT, GoldText, GoldButton } from '@/components/ui';

/* Local YYYY-MM-DD for today (the date input's value format) */
const todayStr = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

/* 2026-12-29 -> "29 Dec 2026, Tuesday" */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const prettyDate = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  if (!y || !m || !d) return s;
  return `${d} ${MONTHS[m - 1]} ${y}, ${DAYS[new Date(y, m - 1, d).getDay()]}`;
};

/**
 * Reusable enquiry popup.
 *  - open / onClose
 *  - eventType: when given, the type is fixed (field disabled), e.g. "Weddings"
 *  - types: list to choose from when eventType is not given
 * Name and phone are mandatory; date starts as today and can be changed.
 * Submitting opens WhatsApp with a tidy, formatted message.
 */
export default function EnquiryDialog({ open, onClose, eventType, types: typesProp }) {
  const types = typesProp && typesProp.length ? typesProp : DEFAULT_WORKS.map((w) => w.title);
  const t = useT();
  const site = useSite();
  const [f, setF] = useState({ name: '', phone: '', type: '', date: todayStr(), message: '' });
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setF({ name: '', phone: '', type: eventType || '', date: todayStr(), message: '' });
      setTouched(false);
    }
  }, [open, eventType]);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const locked = Boolean(eventType);
  const phoneDigits = f.phone.replace(/\D/g, '');
  const err = {
    name: !f.name.trim(),
    phone: phoneDigits.length < 10,
    type: !locked && !f.type,
  };

  const send = (e) => {
    e.preventDefault();
    setTouched(true);
    if (err.name || err.phone || err.type) return;
    const lines = [
      `*New Enquiry – ${site.name}*`,
      '',
      `👤 *Name:* ${f.name.trim()}`,
      `📞 *Phone:* ${f.phone.trim()}`,
      f.type && `🎉 *Event:* ${f.type}`,
      f.date && `📅 *Date:* ${prettyDate(f.date)}`,
      f.message.trim() && `💬 *Message:* ${f.message.trim()}`,
      '',
      'Please get in touch with me. Thank you!',
    ].filter((x) => x !== false && x !== undefined);
    window.open(site.wa(lines.join('\n')), '_blank', 'noopener');
    onClose();
  };

  const fieldSx = {
    '& .MuiInputBase-root': { color: t.text, bgcolor: 'transparent' },
    '& .MuiOutlinedInput-input': { py: { xs: 1.5, md: 1.6 } },
    '& .MuiInputBase-input.Mui-disabled': { WebkitTextFillColor: t.goldText || t.gold, opacity: 1 },
    '& .MuiInputLabel-root': { color: t.muted },
    '& .MuiInputLabel-root.Mui-focused': { color: t.goldText || t.gold },
    '& .MuiOutlinedInput-notchedOutline': { borderColor: t.line },
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.gold },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: t.gold },
    '& .MuiOutlinedInput-root.Mui-disabled .MuiOutlinedInput-notchedOutline': { borderColor: t.gold, borderStyle: 'dashed' },
    '& .MuiSelect-icon': { color: t.muted },
    '& .MuiFormHelperText-root': { ml: 0.5 },
    '& input[type="date"]::-webkit-calendar-picker-indicator': { filter: t.mode === 'dark' ? 'invert(1)' : 'none', cursor: 'pointer' },
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          bgcolor: t.paper, color: t.text, backgroundImage: 'none', borderRadius: 0,
          border: `1px solid ${t.gold}`, boxShadow: '0 40px 90px rgba(0,0,0,.6)', m: { xs: 1.5, md: 2 }, width: { xs: 'calc(100% - 24px)', md: '100%' }, maxHeight: 'calc(100% - 24px)', overflowY: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
        },
      }}
      slotProps={{ backdrop: { sx: { backdropFilter: 'blur(6px)', bgcolor: 'rgba(0,0,0,.65)' } } }}
    >
      <Box component="form" onSubmit={send} noValidate sx={{ position: 'relative', p: { xs: 2.5, md: 4 } }}>
        <Box aria-hidden sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg,transparent,${t.gold},transparent)` }} />
        <IconButton onClick={onClose} aria-label="Close" sx={{ position: 'absolute', top: 10, right: 10, color: t.muted, '&:hover': { color: t.gold } }}>
          <CloseRounded />
        </IconButton>

        <Box sx={{ textAlign: 'center', mb: { xs: 2.5, md: 3 } }}>
          <Box sx={{ fontSize: 11, letterSpacing: '.4em', textTransform: 'uppercase', color: t.goldText || t.gold, mb: 1 }}>Enquiry</Box>
          <Box component="h2" sx={{ fontFamily: 'var(--font-lora), serif', fontWeight: 500, fontSize: { xs: 24, md: 30 }, lineHeight: 1.2, m: 0 }}>
            <GoldText>Enquire Now</GoldText>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mt: 1.5 }}>
            <Box sx={{ width: 50, height: '1px', background: `linear-gradient(90deg,transparent,${t.gold})` }} />
            <Box sx={{ width: 8, height: 8, bgcolor: t.gold, transform: 'rotate(45deg)' }} />
            <Box sx={{ width: 50, height: '1px', background: `linear-gradient(270deg,transparent,${t.gold})` }} />
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gap: { xs: 1.75, md: 2 } }}>
          <TextField
            label="Your Name" required value={f.name} onChange={set('name')} sx={fieldSx} autoFocus
            error={touched && err.name} helperText={touched && err.name ? 'Please enter your name' : ''}
          />
          <TextField
            label="Phone Number" required type="tel" value={f.phone} onChange={set('phone')} sx={fieldSx}
            inputProps={{ inputMode: 'tel' }}
            error={touched && err.phone} helperText={touched && err.phone ? 'Please enter a valid phone number' : ''}
          />
          {locked ? (
            <TextField label="Event" value={eventType} disabled sx={fieldSx} />
          ) : types.length ? (
            <TextField select required label="Event Type" value={f.type} onChange={set('type')} sx={fieldSx}
              error={touched && err.type} helperText={touched && err.type ? 'Please select the event type' : ''}
              SelectProps={{ MenuProps: { PaperProps: { sx: { bgcolor: t.card, color: t.text, border: `1px solid ${t.line}` } } } }}>
              {types.map((x) => <MenuItem key={x} value={x} sx={{ color: t.text }}>{x}</MenuItem>)}
            </TextField>
          ) : null}
          <TextField
            label="Event Date" type="date" value={f.date} onChange={set('date')} sx={fieldSx}
            InputLabelProps={{ shrink: true }} inputProps={{ min: todayStr() }}
          />
          <TextField label="Message (optional)" multiline minRows={2} maxRows={3} value={f.message} onChange={set('message')} sx={fieldSx} />
        </Box>

        <GoldButton type="submit" sx={{ mt: { xs: 2.5, md: 3 }, width: '100%', background: '#25D366', color: '#fff', '&:hover': { background: '#1ebe5b' } }}>
          Send Enquiry on WhatsApp
        </GoldButton>
      </Box>
    </Dialog>
  );
}