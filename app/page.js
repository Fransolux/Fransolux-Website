import About from "./components/About";
import CTA from "./components/CTA";
import FeaturedWork from "./components/FeaturedWork";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Services from "./components/Services";

/** Página de inicio: el orden de los componentes es el orden en pantalla. */
export default function Home() {
  return (
    <>
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Intro />
        <FeaturedWork />
        <Services />
        <About />
        <CTA />
      </main>
      {/* El footer va fuera de <main> para que sea su propio landmark */}
      <Footer />
    </>
  );
}
