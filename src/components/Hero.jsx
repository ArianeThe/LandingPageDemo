/**
 * Hero.jsx — Section d'accroche principale du site
 */
import "../assets/css/hero.css";

function Hero({ data }) {
  const { businessName, tagline, heroText, phone, location } = data;

  return (
    <section className="hero" id="hero">
      <div className="hero__overlay" />

      <div className="hero__content">
        {/* Badge localisation */}
        <p className="hero__location">
          <span className="hero__location-icon">📍</span>
          {location}
        </p>

        {/* Nom & tagline */}
        <h1 className="hero__title">{businessName}</h1>
        <p className="hero__tagline">{tagline}</p>

        {/* Texte d'introduction */}
        <p className="hero__text">{heroText}</p>

        {/* Call-to-action */}
        <div className="hero__actions">
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn btn--primary">
            📞 {phone}
          </a>
          <a href="#contact" className="btn btn--outline">
            Devis gratuit
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
