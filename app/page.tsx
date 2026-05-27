import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { BenefitsSection } from "@/sections/benefits-section";
import { ContactSection } from "@/sections/contact-section";
import { HeroSection } from "@/sections/hero-section";
import { HowItWorksSection } from "@/sections/how-it-works-section";
import { ObjectiveSection } from "@/sections/objective-section";
import { ProblemSection } from "@/sections/problem-section";
import { WorkshopsSection } from "@/sections/workshops-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <ObjectiveSection />
        <HowItWorksSection />
        <WorkshopsSection />
        <BenefitsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
