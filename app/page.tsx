import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import FocusRibbon from "@/components/sections/FocusRibbon";
import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import Experience from "@/components/sections/Experience";
import Leadership from "@/components/sections/Leadership";
import Education from "@/components/sections/Education";
import Training from "@/components/sections/Training";
import PhotoJournal from "@/components/sections/PhotoJournal";
import Contact from "@/components/sections/Contact";
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FocusRibbon />
        <About />
        <Capabilities />
        <Experience />
        <Leadership />
        <Education />
        <Training />
        <PhotoJournal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
