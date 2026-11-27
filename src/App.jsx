import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Expertise from './sections/Expertise';
import Integrations from './sections/Integrations';
import AI from './sections/AI';
import Operations from './sections/Operations';
import Projects from './sections/Projects';
import Leadership from './sections/Leadership';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Integrations />
        <AI />
        <Operations />
        <Projects />
        <Leadership />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
