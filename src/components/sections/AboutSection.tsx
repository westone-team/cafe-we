import { motion } from 'framer-motion';
import { Coffee, ArrowRight } from 'lucide-react';
import FadeInSection from '@/src/components/common/FadeInSection';
import { useSiteData } from '@/src/context/SiteDataContext';

const AboutSection = () => {
  const { getSection } = useSiteData();
  const space = getSection('space');

  return (
    <section
      id="about"
      className="relative -mt-20 md:-mt-32 bg-white rounded-t-[4rem] md:rounded-t-[6rem] pt-24 pb-32 md:pb-48 shadow-[0_-40px_80px_rgba(0,0,0,0.15)] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-20">
        {/* Section Heading */}
        <FadeInSection className="text-center mb-24 max-w-2xl mx-auto">
          <Coffee size={40} className="mx-auto text-[#EDB761] mb-8" />
          <h3 className="text-4xl md:text-6xl font-black text-[#8C3105] leading-tight mb-8 whitespace-pre-line">
            {space?.title || '낯선 도심 속에서\n만나는 익숙한 온기'}
          </h3>
          <div className="w-8 h-[2px] bg-[#EDB761]/30 mx-auto mb-8" />
          <p className="text-[#4A4A4A] leading-relaxed font-light text-lg md:text-xl whitespace-pre-line">
            {space?.subtitle || 'cafe WE는 비워진 마음을 채우고\n나누고 싶은 이야기를 발견하는 섬입니다.'}
          </p>
        </FadeInSection>

        {/* Story Block 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-32">
          <FadeInSection>
            <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              <img src={space?.images[0] || ''} className="w-full h-full object-cover" />
            </div>
          </FadeInSection>

          <FadeInSection className="space-y-8 px-4">
            <h4 className="text-2xl md:text-3xl font-bold text-[#8C3105]">
              {space?.section1Title || '공간이 주는 위로'}
            </h4>
            <p className="text-[#666] leading-relaxed font-light text-base md:text-lg whitespace-pre-line">
              {space?.section1Body || ''}
            </p>
            <div className="flex gap-4">
              <div className="w-12 h-px bg-[#EDB761] self-center" />
              <span className="text-xs font-bold text-[#EDB761] tracking-widest uppercase">
                {space?.slogan || 'Space of comfort'}
              </span>
            </div>
          </FadeInSection>
        </div>

        {/* Story Block 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-10">
          <FadeInSection className="order-2 lg:order-1 space-y-8 px-4">
            <h4 className="text-2xl md:text-3xl font-bold text-[#8C3105]">
              {space?.section2Title || '진심을 담은 한 잔'}
            </h4>
            <p className="text-[#666] leading-relaxed font-light text-base md:text-lg whitespace-pre-line">
              {space?.section2Body || ''}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img src={space?.images[2] || ''} className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img src={space?.images[3] || ''} className="w-full h-full object-cover object-bottom" />
              </div>
            </div>
          </FadeInSection>

          <FadeInSection className="order-1 lg:order-2">
            <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              <img src={space?.images[1] || ''} className="w-full h-full object-cover" />
            </div>
          </FadeInSection>
        </div>

        {/* Call to Action */}
        <FadeInSection className="text-center pt-10">
          <p className="text-[#4A4A4A] leading-relaxed font-light text-lg mb-12 whitespace-pre-line">
            {space?.closing || '오늘 하루, 당신의 무거웠던 짐을 잠시 내려두고\n오직 당신만을 위한 향긋한 휴식을 즐겨보세요.'}
          </p>
          <motion.button
            whileHover={{ x: 10 }}
            className="inline-flex items-center gap-4 text-[#8C3105] font-bold text-lg group border-b-2 border-[#EDB761] pb-2"
          >
            {space?.linkText || 'WE의 스토리 전체보기'}{' '}
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </FadeInSection>
      </div>
    </section>
  );
};

export default AboutSection;
