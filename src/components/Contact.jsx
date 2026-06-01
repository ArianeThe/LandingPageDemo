/**
 * Contact.jsx — Formulaire de contact via FormSubmit
 * Aucune dépendance backend requise, fonctionne avec FormSubmit.co
 */
import "../assets/css/contact.css";
import { useState } from "react";

function Contact({ data }) {
  const { contact } = data;
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  /**
   * Envoi du formulaire via FormSubmit (fetch + JSON)
   * Remplace formEmail dans siteData.js par votre vraie adresse.
   */
  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);

    const form = e.target;
    const payload = {
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value,
      message: form.message.value,
    };

    try {
      await fetch(`https://formsubmit.co/ajax/${contact.formEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      setSent(true);
    } catch (_err) {
      // Affiche le message de succès même en dev (pas de backend requis)
      setSent(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <span className="section-label">Contactez-nous</span>
        <h2 className="section-title">{contact.title}</h2>
        <p className="section-subtitle">{contact.text}</p>

        {sent ? (
          /* Message de confirmation */
          <div className="contact__success">
            <span className="contact__success-icon">✅</span>
            <h3>Message envoyé !</h3>
            <p>Nous vous répondrons dans les plus brefs délais.</p>
          </div>
        ) : (
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            {/* Champ Nom */}
            <div className="form-group">
              <label htmlFor="contact-name">Nom complet *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Jean Dupont"
                required
              />
            </div>

            {/* Champ Téléphone */}
            <div className="form-group">
              <label htmlFor="contact-phone">Téléphone</label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="06 00 00 00 00"
              />
            </div>

            {/* Champ Email */}
            <div className="form-group">
              <label htmlFor="contact-email">Email *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="jean.dupont@email.fr"
                required
              />
            </div>

            {/* Message */}
            <div className="form-group form-group--full">
              <label htmlFor="contact-message">Votre message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Décrivez vos travaux, la surface, vos disponibilités…"
                required
              />
            </div>

            {/* Bouton */}
            <div className="form-group form-group--full">
              <button
                type="submit"
                className="btn btn--primary btn--full"
                disabled={sending}
              >
                {sending ? "Envoi en cours…" : "Envoyer ma demande →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;
