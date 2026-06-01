/**
 * About.jsx — Section de présentation de l'entreprise
 */
import "../assets/css/about.css";

function About({ data }) {
  const { about } = data;

  return (
    <section className="about section" id="about">
      <div className="container">
        {/* Étiquette de section */}
        <span className="section-label">Notre histoire</span>

        <h2 className="section-title">{about.title}</h2>

        <div className="about__body">
          {/* Icône décorative */}
          <div className="about__icon-wrap">
            <span className="about__icon">🏆</span>
          </div>

          <p className="about__text">{about.text}</p>
        </div>

        {/* Chiffres clés */}
        <div className="about__stats">
          <div className="stat">
            <span className="stat__number">20+</span>
            <span className="stat__label">Ans d'expérience</span>
          </div>
          <div className="stat">
            <span className="stat__number">500+</span>
            <span className="stat__label">Chantiers réalisés</span>
          </div>
          <div className="stat">
            <span className="stat__number">98%</span>
            <span className="stat__label">Clients satisfaits</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
