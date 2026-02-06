import { useScroll, useTransform } from 'framer-motion';
import { Header, Footer, HeroSection, AboutSection, SpaceSection, MenuSection, VisitSection } from '@/src/components';

const App = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  return (
    <div className="relative w-full bg-[#EAEAEC] overflow-x-hidden min-h-screen text-[#4A4A4A] scroll-smooth">
      <Header />

      <HeroSection
        heroOpacity={heroOpacity}
        heroScale={heroScale}
        contentY={contentY}
      />

      <main className="relative z-20 w-full">
        <AboutSection />
        <SpaceSection />
        <MenuSection />
        <VisitSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
