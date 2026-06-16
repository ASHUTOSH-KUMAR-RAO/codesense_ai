import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import FAQ from "@/components/landing/Faq";
import NeuralForge from "@/components/landing/NeuralForge";

export default function Home() {
  return (
    <div
      style={{
        width: "100%",
        position: "relative",
        backgroundColor: "transparent",
      }}
    >
      <Hero />
      <Features />
      <HowItWorks />
      <NeuralForge/>
      <FAQ/>
      <Footer />
    </div>
  );
}
