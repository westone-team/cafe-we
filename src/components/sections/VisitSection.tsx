import { MapPin, Clock, Phone } from 'lucide-react';
import FadeInSection from '@/src/components/common/FadeInSection';
import { useSiteData } from '@/src/context/SiteDataContext';

const VisitSection = () => {
  const { getSection } = useSiteData();
  const visit = getSection('visit_info');

  return (
    <section
      id="visit"
      className="relative z-30 bg-white rounded-t-[4rem] md:rounded-t-[6rem] pt-48 pb-24 px-6 md:px-20 -mt-12 md:-mt-20 scroll-mt-20"
    >
      <FadeInSection className="max-w-screen-xl mx-auto grid grid-cols-1 gap-24 items-center justify-items-center text-center">
        <div className="space-y-16">
          <div className="space-y-4">
            <span className="text-sm font-bold text-[#A05F49] tracking-[0.4em] uppercase">
              {visit?.subtitle || 'Find Us'}
            </span>
            <h3 className="text-5xl md:text-6xl font-black text-[#8C3105] tracking-tighter">
              {visit?.title || 'Visit Us'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Address Card */}
            <div className="flex flex-row md:flex-col items-center gap-6 md:gap-4 p-8 bg-[#EAEAEC]/40 rounded-[2.5rem] border border-black/5 md:hover:border-[#85A514] transition-colors">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-[#8C3105] shadow-xl shrink-0">
                <MapPin size={32} />
              </div>
              <div className="text-left md:text-center">
                <p className="text-xs font-black text-[#8C3105] uppercase tracking-widest mb-2">
                  Address
                </p>
                <p className="text-lg text-[#4A4A4A] font-medium leading-snug">
                  {visit?.infoAddress || ''}
                  <br />
                  <span className="text-sm opacity-60">{visit?.infoDetailAddress || ''}</span>
                </p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="flex flex-row md:flex-col items-center gap-6 md:gap-4 p-8 bg-[#EAEAEC]/40 rounded-[2.5rem] border border-black/5 md:hover:border-[#85A514] transition-colors">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-[#8C3105] shadow-xl shrink-0">
                <Clock size={32} />
              </div>
              <div className="text-left md:text-center">
                <p className="text-xs font-black text-[#8C3105] uppercase tracking-widest mb-2">
                  Open Hours
                </p>
                <p className="text-lg text-[#4A4A4A] font-medium leading-snug whitespace-pre-line">
                  {visit?.infoOpen || ''}
                </p>
              </div>
            </div>

            {/* Contact Card */}
            <div className="flex flex-row md:flex-col items-center gap-6 md:gap-4 p-8 bg-[#EAEAEC]/40 rounded-[2.5rem] border border-black/5 md:hover:border-[#85A514] transition-colors">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-[#8C3105] shadow-xl shrink-0">
                <Phone size={32} />
              </div>
              <div className="text-left md:text-center">
                <p className="text-xs font-black text-[#8C3105] uppercase tracking-widest mb-2">
                  Contact
                </p>
                <p className="text-lg text-[#4A4A4A] font-medium leading-snug">
                  {visit?.infoContact || ''}
                  <br />
                  <span className="text-sm text-[#85A514] font-bold">포장 & 예약</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
};

export default VisitSection;
