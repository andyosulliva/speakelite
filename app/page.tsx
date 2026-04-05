import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import About from "@/components/About";
import Transformation from "@/components/Transformation";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Topics from "@/components/Topics";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <About />
        <Transformation />
        <Testimonials />
        <Pricing />
        <Topics />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
