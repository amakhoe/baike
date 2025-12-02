import { Footer } from "@/sections/Footer";

import ResponsiveImageSlider from "@/sections/Projects";
import VehicleCard from "@/sections/Slide/Index";
import SolarFeatures from "@/sections/Feature";
import { BP2 } from "@/sections/p2";
import SolarSolutions from "@/sections/product";
import Header from "@/sections/Hero";
import WhyCowboySection from "@/sections/Z2";
import FAQ from "@/sections/FAQs";
import NissanHeroSection from "@/sections/Vd";
import AboutSection from "@/sections/About";
export default function Home() {
  return (
    <div>
        <Header/>
        <SolarFeatures/>
       <SolarSolutions/>
        <NissanHeroSection/>
       <VehicleCard/>
       <ResponsiveImageSlider/>
       <AboutSection/>
       <FAQ/>
      <Footer/>
    </div>
  )
}
