import { Hero } from "../sections/Hero";
import { CaseStudiesPreview } from "../sections/CaseStudiesPreview";
import { GalleryPreview } from "../sections/GalleryPreview";
import { About } from "../sections/About";
import { Contact } from "../sections/Contact";

export function Home() {
  return (
    <>
      <Hero />
      <CaseStudiesPreview />
      <GalleryPreview />
      <About />
      <Contact />
    </>
  );
}
