import FadeInSection from '@/src/components/common/FadeInSection';
import { useSiteData } from '@/src/context/SiteDataContext';

const SpaceSection = () => {
  const { getSection } = useSiteData();
  const nature = getSection('nature');

  return (
    <section
      id="space"
      className="relative z-10 bg-[#EAEAEC] overflow-hidden rounded-t-[4rem] md:rounded-t-[6rem] -mt-12 md:-mt-20 scroll-mt-20"
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-20 py-32 md:py-48">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeInSection className="order-2 lg:order-1 group">
            <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] md:aspect-video lg:aspect-[4/5] shadow-3xl">
              <img
                src={nature?.images[0] || ''}
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 brightness-110 saturate-120"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#F5E6D3]/90 to-transparent" />
              <div className="absolute bottom-12 left-10">
                <p className="text-4xl font-serif italic text-[#8C3105] tracking-wide">
                  {nature?.imageText || 'Nature Inside'}
                </p>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection className="order-1 lg:order-2 space-y-8">
            <h3 className="text-4xl md:text-5xl font-black text-[#8C3105]">
              {nature?.title || '자연을 품은 유리 정원'}
            </h3>
            <p className="text-lg md:text-xl leading-relaxed font-light text-[#666] whitespace-pre-line">
              {nature?.description || '투명한 천장으로 쏟아지는 사계절의 햇살과\n살아있는 초록 식물들이 어우러진 공간.\n도심 한복판에서 숲속에 있는 듯한 평온함을 경험하세요.'}
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-black/5">
              <div>
                <p className="text-[#8C3105] font-bold text-2xl mb-1">{nature?.stat1Value || '365'}</p>
                <p className="text-xs text-[#A05F49] uppercase tracking-widest">{nature?.stat1Label || 'Days of green'}</p>
              </div>
              <div>
                <p className="text-[#8C3105] font-bold text-2xl mb-1">{nature?.stat2Value || '100%'}</p>
                <p className="text-xs text-[#A05F49] uppercase tracking-widest">{nature?.stat2Label || 'Natural light'}</p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default SpaceSection;
