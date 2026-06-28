import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

import { Link } from "react-router-dom";
import HomeNavbar from "../components/HomePage/HomeNavbar";
import HeroSection from "../components/HomePage/HeroSection";
import Features from "../components/HomePage/Features";
import HowItWorks from "../components/HomePage/HowItWorks";
import StatsSection from "../components/HomePage/StatsSection";
import Testimonials from "../components/HomePage/Testimonials";
import CTASection from "../components/HomePage/CTASection";
import Footer from "../components/HomePage/Footer";

function Home() {

    const { theme } = useContext(ThemeContext);

  return (
    <div
className={
theme==="light"
?"bg-white text-black"
:"bg-gray-950 text-white"
}
>
      <HomeNavbar />

      <HeroSection />

      <Features />

      <HowItWorks />

      <StatsSection />

      <Testimonials />

      <CTASection />

      <Footer />
    </div>
  );
}

export default Home;
