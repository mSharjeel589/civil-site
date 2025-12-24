import AdditionalServices from '@/components/AdditionalServices';
import FAQSection from '@/components/FAQSection';
import HeroSection from '@/components/HeroSection'; 
import ProjectsSection from '@/components/ProjectsSection';
import ServicesSection from '@/components/ServicesSection';
import StatsCounter from '@/components/StatsCounter';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import WhoWeAre from '@/components/WhoWeAre';
import WhyChooseUs from '@/components/WhyChooseUs';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <WhoWeAre />
      <StatsCounter />
      <ServicesSection />
      <AdditionalServices />
      <WhyChooseUs />
      <ProjectsSection />
      <TestimonialsCarousel />
      <FAQSection />
    </div>
  );
}