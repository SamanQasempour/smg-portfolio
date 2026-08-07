import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navigation } from "@/components/ui/Navigation";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Focus } from "@/components/sections/Focus";
import { Skills } from "@/components/sections/Skills";
import { AIDev } from "@/components/sections/AI";
import { Projects } from "@/components/sections/Projects";
import { InfrastructureLab } from "@/components/sections/InfrastructureLab";
import { GitHubSection } from "@/components/sections/GitHub";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <main id="main-content" className="flex flex-col">
        <Hero />
        <About />
        <Focus />
        <Skills />
        <AIDev />
        <Projects />
        <InfrastructureLab />
        <GitHubSection />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Navigation />
    </>
  );
}
