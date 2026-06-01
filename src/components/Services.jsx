/**
 * Services.jsx — Liste des prestations proposées
 */
import "../assets/css/services.css";

function Services({ data }) {
  const { services } = data;

  return (
    <section className="services section" id="services">
      <div className="container">
        <span className="section-label">Ce que nous faisons</span>
        <h2 className="section-title">Nos prestations</h2>
        <p className="section-subtitle">
          De la petite réparation à la rénovation complète, nous intervenons sur tous types de travaux.
        </p>

        <ul className="services__grid">
          {services.map((service, index) => (
            <li key={index} className="service-card">
              <span className="service-card__icon">{service.icon}</span>
              <span className="service-card__label">{service.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
