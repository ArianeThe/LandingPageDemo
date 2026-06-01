/**
 * Footer.jsx — Pied de page du site
 */
import "../assets/css/footer.css";

function Footer({ data }) {
  const { businessName, location, phone, email } = data;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Colonne gauche : identité */}
        <div className="footer__brand">
          <span className="footer__name">{businessName}</span>
          <span className="footer__location">📍 {location}</span>
        </div>

        {/* Colonne centre : liens rapides */}
        <nav className="footer__nav" aria-label="Navigation pied de page">
          <a href="#about">À propos</a>
          <a href="#services">Prestations</a>
          <a href="#gallery">Galerie</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Colonne droite : coordonnées */}
        <div className="footer__contact">
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="footer__phone">
            📞 {phone}
          </a>
          <a href={`mailto:${email}`} className="footer__email">
            ✉️ {email}
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer__bottom">
        <p>
          © {year} {businessName} — Tous droits réservés
        </p>
      </div>
    </footer>
  );
}

export default Footer;
