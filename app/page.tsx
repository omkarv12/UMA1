import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import PartnersSlider from "@/components/PartnersCategories";
import UmaSection from "@/components/UmaSection";
import CorePrograms from "@/components/CorePrograms";
import CollegeEngagement from "@/components/CollegeEngagement";
import Footer from "@/components/Footer";
import APAVSection from "@/components/APAVSection";
import GIOSection from "@/components/GIOSection";
import Timeline from "@/components/Timeline";
import CaseStudies from "@/components/CaseStudies";
import People from "@/components/People";
import Resources from "@/components/Resources";
import Apply from "@/components/Apply";
import Institutes from "@/components/Institutes";












export default function Home() {
  return (
    <main>
      <Header />
      <HeroSlider />
      <UmaSection /> 
      <CorePrograms />
      <APAVSection />
      <GIOSection />
      <Timeline />
      <CollegeEngagement />
      <People/>
      <Resources/>
      <Apply/>
      <PartnersSlider/> 
      <Institutes/>
      <Footer />
    
      
    </main>
  );
}