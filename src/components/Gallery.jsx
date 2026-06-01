/**
 * Gallery.jsx — Galerie de réalisations
 * Grille responsive : 2 col. mobile → 3 col. desktop
 */
import "../assets/css/gallery.css";

function Gallery({ data }) {
  const { gallery } = data;

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <span className="section-label">Nos réalisations</span>
        <h2 className="section-title">Galerie</h2>
        <p className="section-subtitle">
          Quelques exemples de nos travaux réalisés chez nos clients.
        </p>

        <div className="gallery__grid">
          {gallery.map((item, index) => (
            <figure key={index} className="gallery__item">
              <img
                src={item.img}
                alt={item.title}
                className="gallery__img"
                loading="lazy"
              />
              <figcaption className="gallery__caption">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
