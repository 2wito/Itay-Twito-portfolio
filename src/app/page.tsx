import { Contact, Footer } from "@/components/contact";
import { Hero } from "@/components/hero";
import { LookingFor } from "@/components/looking-for";
import { Nav } from "@/components/nav";
import { Personal } from "@/components/personal";
import { Projects } from "@/components/projects";
import { Resume } from "@/components/resume";
import { SocialRail } from "@/components/social-rail";
import { getPortfolioData } from "@/lib/github";

export default async function Home() {
  const { projects } = await getPortfolioData();
  return (
    <>
      <a
        href="#resume"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Nav />
      <SocialRail />
      <main>
        <Hero />
        <LookingFor />
        <Resume />
        <Projects projects={projects} />
        <Contact />
        <Personal />
      </main>
      <Footer />
    </>
  );
}
