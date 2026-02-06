import { motion } from 'framer-motion';
import { Leaf, Sun } from 'lucide-react';
import FadeInSection from '@/src/components/common/FadeInSection';
import { LEAF_DECORATIONS } from '@/src/constants';
import { useSiteData } from '@/src/context/SiteDataContext';

const MenuSection = () => {
  const { getSection, getDailyMenuItems } = useSiteData();
  const menuSection = getSection('daily_menu_section');
  const dailyItems = getDailyMenuItems();

  return (
    <section
      id="menu"
      className="relative z-20 bg-[#8C3105] text-white rounded-t-[4rem] md:rounded-t-[6rem] px-6 md:px-20 py-32 md:py-48 overflow-hidden -mt-12 md:-mt-20 scroll-mt-20"
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#EDB761]/5 blur-[120px] pointer-events-none" />

      {/* Decorative Leaves */}
      {LEAF_DECORATIONS.map((leaf, i) => (
        <div key={i} className={`absolute ${leaf.className} pointer-events-none`}>
          <Leaf size={leaf.size} />
        </div>
      ))}

      <FadeInSection className="relative z-10 max-w-screen-xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-24">
          <Sun size={48} className="mx-auto text-[#EDB761] mb-8" />
          <h3 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
            {menuSection?.title || 'Daily Menu'}
          </h3>
          <div className="w-12 h-1 bg-[#EDB761] mx-auto mb-6" />
          <p className="text-white/60 text-lg font-light tracking-wide italic whitespace-pre-line">
            {menuSection?.description || '오직 cafe WE에서만 만날 수 있는 특별한 맛의 기록'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {dailyItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -15 }}
              className="group flex flex-col items-center text-center space-y-6"
            >
              <div className="w-48 aspect-square rounded-[2rem] overflow-hidden shadow-2xl mb-4">
                <img
                  src={item.imageUrl}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-bold group-hover:text-[#EDB761] transition-colors">
                  {item.name}
                </h4>
                <p className="text-xs text-white/40 uppercase tracking-[0.3em]">{item.engName}</p>
              </div>
              <p className="text-sm text-white/60 font-light leading-relaxed px-4 whitespace-pre-line">
                {item.description}
              </p>
              <span className="text-2xl font-black text-[#EDB761]">{item.price}</span>
            </motion.div>
          ))}
        </div>

        <motion.div className="flex justify-center mt-24">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-5 bg-[#EDB761] text-[#8C3105] font-black rounded-full shadow-2xl text-xl tracking-wider transition-all"
          >
            {menuSection?.buttonText || '다른 메뉴 둘러보기'}
          </motion.button>
        </motion.div>
      </FadeInSection>
    </section>
  );
};

export default MenuSection;
