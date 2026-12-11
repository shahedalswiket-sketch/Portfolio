import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Education, Experience, Goals, Leadership } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { site } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.arabicName,
  jobTitle: site.title,
  email: `mailto:${site.email}`,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Qatif", addressCountry: "SA" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Imam Abdulrahman Bin Faisal University" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <div className="border-t border-line" />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Leadership />
      <Goals />
      <Contact />
    </>
  );
}
