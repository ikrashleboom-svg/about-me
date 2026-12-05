import {
  About,
  Achievements,
  Contact,
  Education,
  Hero,
  Process,
  Projects,
  Skills,
} from "@/components/Sections";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="mx-auto max-w-[960px] px-4 focus:outline-none">
        <Hero />
        <About />
        <Education />
        <Achievements />
        <Skills />
        <Projects />
        <Process />
        <Contact />
      </main>
      <SiteFooter buildYear={new Date().getFullYear()} />
    </>
  );
}
