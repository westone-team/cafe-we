export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#space', label: 'Space' },
  { href: '#visit', label: 'Visit' },
] as const;

export const LEAF_DECORATIONS = [
  { className: 'top-10 left-10 opacity-10 -rotate-45', size: 60 },
  { className: 'top-32 left-1/4 opacity-[0.05] rotate-12', size: 40 },
  { className: 'top-20 right-20 opacity-[0.08] rotate-90', size: 80 },
  { className: 'top-1/2 left-10 opacity-[0.05] -rotate-12', size: 100 },
  { className: 'top-2/3 right-1/4 opacity-[0.06] rotate-45', size: 50 },
  { className: 'bottom-32 left-20 opacity-[0.08] rotate-180', size: 70 },
  { className: 'bottom-10 right-10 opacity-10 -rotate-90', size: 90 },
  { className: 'bottom-1/4 left-1/3 opacity-[0.04] rotate-6 hidden md:block', size: 120 },
  { className: 'top-1/3 right-10 opacity-[0.07] rotate-150', size: 60 },
  { className: 'bottom-1/3 left-10 opacity-[0.06] -rotate-60', size: 50 },
] as const;
