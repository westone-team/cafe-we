import { motion, MotionValue } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useSiteData } from '@/src/context/SiteDataContext';

interface HeroSectionProps {
  heroOpacity: MotionValue<number>;
  heroScale: MotionValue<number>;
  contentY: MotionValue<number>;
}

const HeroSection = ({ heroOpacity, heroScale, contentY }: HeroSectionProps) => {
  const { getSection } = useSiteData();
  const hero = getSection('hero');

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        style={{ scale: heroScale }}
        className="absolute inset-0 z-0 transform-gpu will-change-transform"
      >
        <picture className="w-full h-full block">
          <source media="(min-width: 768px)" srcSet={hero?.images[1] || ''} />
          <img
            src={hero?.images[0] || ''}
            alt="Hero"
            className="w-full h-full object-cover brightness-[0.85] scale-105"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent via-60% to-white" />
      </motion.div>

      <motion.div
        style={{ opacity: heroOpacity, y: contentY }}
        className="relative z-10 text-center text-white px-4 drop-shadow-xl transform-gpu will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <span className="text-xs md:text-sm font-light tracking-[0.5em] mb-4 block uppercase opacity-80 whitespace-pre-line">
            {hero?.title || '따뜻한 우리의 안식처'}
          </span>
          <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-4 text-[#EDB761]">
            WE
          </h2>
          <div className="w-12 md:w-20 h-[3px] bg-white mx-auto mb-8 rounded-full" />
          <p className="text-base md:text-xl font-light tracking-[0.4em] max-w-lg mx-auto leading-relaxed uppercase whitespace-pre-line">
            {hero?.subtitle || '우리의 이야기가 이어지는 곳'}
          </p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-24 md:mt-32 cursor-pointer opacity-60 mx-auto w-fit"
        >
          <ChevronDown size={32} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
