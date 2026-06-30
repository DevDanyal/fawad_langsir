import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import FeaturedWork from "@/components/home/FeaturedWork";
import ServicesSnapshot from "@/components/home/ServicesSnapshot";
import TestimonialHighlight from "@/components/home/TestimonialHighlight";
import CTABanner from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedWork />
      <ServicesSnapshot />
      <TestimonialHighlight />
      <CTABanner />
    </>
  );
}
