import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { InfrastructureLab } from "@/components/sections/InfrastructureLab";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col gap-y-24 md:gap-y-32 lg:gap-y-40">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <InfrastructureLab />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
