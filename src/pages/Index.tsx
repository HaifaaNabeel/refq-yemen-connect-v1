import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import AboutSection from "@/components/home/AboutSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import NewsSliderSection from "@/components/home/NewsSliderSection";
import PartnersSection from "@/components/home/PartnersSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import CtaSection from "@/components/home/CtaSection";
import PageLoader from "@/components/PageLoader";

const Index = () => (
  <Layout>
    <PageLoader />
    <HeroSection />
    <StatsSection />
    <AboutSection />
    <ProgramsSection />
    <NewsSliderSection />
    <PartnersSection />
    <VisionMissionSection />
    <CtaSection />
  </Layout>
);

export default Index;
