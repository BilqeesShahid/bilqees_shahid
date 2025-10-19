import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Skills Section */}
      <section className="py-12 bg-transparent shadow-[0_6px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_6px_20px_rgba(255,255,255,0.25)] transition-shadow duration-300">
        <div className="container">
          <Skills />
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-12 shadow-[0_6px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_6px_20px_rgba(255,255,255,0.25)] transition-shadow duration-300">
        <div className="container">
          <Projects />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 bg-transparent shadow-[0_6px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_6px_20px_rgba(255,255,255,0.25)] transition-shadow duration-300">
        <div className="container">
          <Services />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-transparent shadow-[0_6px_20px_rgba(0,0,0,0.12)] dark:shadow-[0_6px_20px_rgba(255,255,255,0.25)] transition-shadow duration-300">
        <div className="container">
          <Contact />
        </div>
      </section>

      <Footer />
    </>
  );
}
