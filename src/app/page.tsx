import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import Products from "@/components/Products";
import ToolsShowcase from "@/components/ToolsShowcase";
import StatsBand from "@/components/StatsBand";
import Solutions from "@/components/Solutions";
import Courses from "@/components/Courses";
import GettingStarted from "@/components/GettingStarted";
import CustomerStories from "@/components/CustomerStories";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Enterprise from "@/components/Enterprise";
import Sponsors from "@/components/Sponsors";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LogoStrip />
        <Products />
        <ToolsShowcase />
        <StatsBand />
        <Solutions />
        <Courses />
        <GettingStarted />
        <CustomerStories />
        <TestimonialCarousel />
        <Enterprise />
        <Sponsors />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
