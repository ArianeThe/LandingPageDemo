/**
 * siteData.js — Fichier de configuration central du site vitrine.
 * ✏️ Modifiez uniquement ce fichier pour personnaliser le contenu.
 */

const siteData = {
  // ─── Identité de l'entreprise ───────────────────────────────────────────
  businessName: "Dupont Rénovation",
  tagline: "Ce site est une démonstration d'une landing page (un site one page) permettant de visualiser un résultat pour votre activité",
  phone: "06 30 16 52 13 ",
  email: "clicknaccess.fr@gmail.com",
  location: "Bordeaux & alentours (33)",

  // ─── Section Hero ────────────────────────────────────────────────────────
  heroText:
    "Plomberie, carrelage, peinture… Nous prenons en charge tous vos travaux de rénovation avec soin et professionnalisme. Devis gratuit sous 24h.",

  // ─── Section À propos ────────────────────────────────────────────────────
  about: {
    title: "Qui sommes-nous ?",
    text: "Entreprise familiale fondée en 2005, Dupont Rénovation intervient auprès des particuliers et professionnels de la région bordelaise. Forts de plus de 20 ans d'expérience, nous mettons notre savoir-faire à votre service pour des travaux durables et soignés. Chaque chantier est traité avec le même niveau d'exigence, que ce soit une retouche de peinture ou une rénovation complète de salle de bains.",
  },

  // ─── Prestations ─────────────────────────────────────────────────────────
  services: [
    { icon: "🪣", label: "Plomberie & sanitaires" },
    { icon: "🖌️", label: "Peinture intérieure & extérieure" },
    { icon: "🏠", label: "Carrelage & faïence" },
    { icon: "⚡", label: "Électricité générale" },
    { icon: "🚿", label: "Rénovation salle de bains" },
    { icon: "🪟", label: "Pose de fenêtres & portes" },
    { icon: "🧱", label: "Maçonnerie & enduits" },
    { icon: "🌿", label: "Aménagement extérieur" },
  ],

  // ─── Galerie ─────────────────────────────────────────────────────────────
  gallery: [
    {
      title: "Rénovation salle de bains",
      img: "https://picsum.photos/seed/bathroom/600/400",
    },
    {
      title: "Peinture salon moderne",
      img: "https://picsum.photos/seed/painting/600/400",
    },
    {
      title: "Pose carrelage cuisine",
      img: "https://picsum.photos/seed/tiles/600/400",
    },
    {
      title: "Installation sanitaires",
      img: "https://picsum.photos/seed/plumbing/600/400",
    },
    {
      title: "Réfection façade",
      img: "https://picsum.photos/seed/facade/600/400",
    },
    {
      title: "Terrasse bois",
      img: "https://picsum.photos/seed/terrace/600/400",
    },
  ],

  // ─── Section Contact ──────────────────────────────────────────────────────
  contact: {
    title: "Demandez votre devis gratuit",
    text: "Disponible du lundi au vendredi de 8h à 18h. Réponse garantie sous 24h.",
    // L'email FormSubmit — remplacez par votre adresse email réelle
    formEmail: "contact@dupont-renovation.fr",
  },
};

export default siteData;
