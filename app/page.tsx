import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import FeatureSection from "@/components/FeatureSection";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import EmailWaitlist from "@/components/EmailWaitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        <Hero />
        <HowItWorks />
        <FeatureSection />
        <Testimonials />
        <Pricing />
        <FAQ />
        <EmailWaitlist />
        <Footer />
      </main>
    </>
  );
}
