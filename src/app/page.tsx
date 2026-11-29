import { DocumentLanguage } from "@/components/DocumentLanguage";
import { About, Contact, Hero, Projects, Skills } from "@/components/Sections";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <DocumentLanguage />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="mx-auto max-w-[960px] px-4 focus:outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <SiteFooter buildYear={new Date().getFullYear()} />
    </>
  );
}
