
export interface MenuItem {
  id: string;
  name: string;
  engName: string;
  description: string;
  price: string;
  imageUrl: string;
  category: 'Coffee' | 'Bread' | 'Ade' | 'Dessert';
}

export interface SectionContent {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  description?: string;
  images: string[];
  // "space" section fields
  section1Title?: string;
  section1Body?: string;
  slogan?: string;
  section2Title?: string;
  section2Body?: string;
  closing?: string;
  linkText?: string;
  // "nature" section fields
  imageText?: string;
  stat1Value?: string;
  stat1Label?: string;
  stat2Value?: string;
  stat2Label?: string;
  // "daily_menu" and "visit" section fields
  buttonText?: string;
  infoAddress?: string;
  infoDetailAddress?: string;
  infoOpen?: string;
  infoContact?: string;
}

export interface SiteSettings {
  instagramUrl: string;
  naverBlogUrl: string;
  address: string;
}

export type AdminView = 'content' | 'images' | 'menu' | 'daily' | 'settings';
