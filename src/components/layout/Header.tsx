import { Instagram, MapPin } from 'lucide-react';
import { NAV_LINKS } from '@/src/constants';
import { useSiteData } from '@/src/context/SiteDataContext';

const Header = () => {
  const { settings } = useSiteData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 md:px-12 py-6 md:py-8 text-black">
      <h1
        className="text-xl md:text-2xl font-bold tracking-[0.3em] uppercase cursor-pointer"
        onClick={scrollToTop}
      >
        cafe WE
      </h1>

      <nav className="hidden md:flex gap-12 text-xs font-bold tracking-widest uppercase text-black">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:text-[#EDB761] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex gap-4 md:gap-6 text-black">
        <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
          <Instagram size={22} className="cursor-pointer hover:scale-110 transition-transform" />
        </a>
        <MapPin size={22} className="cursor-pointer hover:scale-110 transition-transform" />
      </div>
    </header>
  );
};

export default Header;
