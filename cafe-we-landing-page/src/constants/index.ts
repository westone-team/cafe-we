import breadImg from '@/src/assets/images/bread.jpg';
import grapefruitAdeImg from '@/src/assets/images/grapefruit_ade.jpg';
import dubaiImg from '@/src/assets/images/dubai.jpg';

export const BRAND_COLORS = {
  background: '#EAEAEC',
  gold: '#EDB761',
  brown: '#8C3105',
  terracotta: '#A05F49',
  sage: '#85A514',
  text: '#4A4A4A',
  textLight: '#666',
} as const;

export const CAFE_INFO = {
  name: 'cafe WE',
  address: '경기도 하남시 창우동',
  addressDetail: '5호선 하남검단산역 인근',
  hours: {
    weekday: '월~토: 7:00 - 21:30',
    weekend: '일: 8:30 - 21:00',
  },
  contact: '0507-1351-8252',
  instagram: '@cafe_we_official',
} as const;

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#space', label: 'Space' },
  { href: '#visit', label: 'Visit' },
] as const;

export const MENU_ITEMS = [
  {
    name: '명란소금빵',
    eng: 'Pollack Roe Salt Bread',
    price: '4.5',
    desc: '수제 명란소스와 마요네즈를 곁들인\n시그니처 소금빵',
    img: breadImg,
  },
  {
    name: '자몽 에이드',
    eng: 'Grapefruit Ade',
    price: '4.9',
    desc: '신선한 자몽을 넣어 만든 상큼한 자몽 에이드',
    img: grapefruitAdeImg,
  },
  {
    name: '두바이 쫀득쿠키',
    eng: 'Dubai Chewy Cookie',
    price: '5.3',
    desc: '직접 굽고 깐 피스타치오와 찐 카다이프 면으로 만든\n수제 바삭쫀득 디저트',
    img: dubaiImg,
  },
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
