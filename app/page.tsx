import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Products } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col gap-y-24 md:gap-y-32 lg:gap-y-40">
        <Hero />
        <FeaturedProject />
        <Products />
        <TechStack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
