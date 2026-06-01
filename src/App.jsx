/**
 * App.jsx — Assemblage principal des composants
 * L'ordre des sections : Hero → About → Services → Gallery → Contact → Footer
 */

import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import siteData from "./data/siteData";

function App() {
  return (
    <>
      {/* Navigation fixe */}
      <header className="navbar">
        <div className="navbar__inner container">
          <a href="#hero" className="navbar__logo">
            {siteData.businessName}
          </a>
          <nav className="navbar__links" aria-label="Navigation principale">
            <a href="#about">À propos</a>
            <a href="#services">Prestations</a>
            <a href="#gallery">Galerie</a>
            <a href="#contact" className="navbar__cta">
              Devis gratuit
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Hero     data={siteData} />
        <About    data={siteData} />
        <Services data={siteData} />
        <Gallery  data={siteData} />
        <Contact  data={siteData} />
      </main>

      <Footer data={siteData} />
    </>
  );
}

export default App;
