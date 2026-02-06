import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { useSiteData } from '@/src/context/SiteDataContext';

const Footer = () => {
  const { settings } = useSiteData();

  return (
    <footer className="relative z-40 bg-[#EAEAEC] pt-24 pb-24 px-6 md:px-20 text-center">
      <div className="flex flex-col items-center max-w-screen-xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-7xl md:text-[12rem] font-black text-[#8C3105]/10 mb-[-2rem] md:mb-[-4rem] pointer-events-none uppercase tracking-tighter"
        >
          cafe WE
        </motion.h2>

        <div className="relative z-10 flex flex-col items-center space-y-12">
          <h3 className="text-4xl md:text-5xl font-black text-[#8C3105] tracking-tighter">
            우리의 시간이 머무는 곳
          </h3>

          <div className="flex gap-12 text-[#8C3105] items-center">
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
              <Instagram size={36} className="hover:scale-125 transition-transform cursor-pointer" />
            </a>
            <a href={settings.naverBlogUrl} target="_blank" rel="noopener noreferrer">
              <div className="w-9 h-9 rounded-lg bg-[#8C3105] flex items-center justify-center text-sm text-white font-black shadow-xl hover:scale-125 transition-transform cursor-pointer">
                N
              </div>
            </a>
          </div>

          <div className="h-px w-40 bg-black/10" />

          <div className="space-y-4">
            <p className="text-xs md:text-sm text-[#A05F49] uppercase tracking-[0.6em] opacity-40">
              where we connect our stories
            </p>
            <p className="text-[10px] md:text-xs text-[#A05F49] uppercase tracking-[0.2em] opacity-30">
              &copy; 2024 cafe WE. all rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
