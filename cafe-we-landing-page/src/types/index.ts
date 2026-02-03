import { ReactNode } from 'react';

export interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
}

export interface MenuItem {
  name: string;
  eng: string;
  price: string;
  desc: string;
  img: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface LeafDecoration {
  className: string;
  size: number;
}
