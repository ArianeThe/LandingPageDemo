# 🔧 Site Vitrine Artisan — Template One-Page

Template React (Vite) prêt à l'emploi pour créer rapidement un site vitrine professionnel pour n'importe quel artisan.

---

## ✨ Fonctionnalités

- ✅ **One-page** avec navigation fluide (scroll)
- ✅ **100% piloté par données** — tout le contenu dans `siteData.js`
- ✅ **Responsive** — mobile-first, adapté tablette et desktop
- ✅ **Formulaire de contact** sans serveur via [FormSubmit](https://formsubmit.co)
- ✅ **SEO** — balises meta, Open Graph, lang=fr
- ✅ **Déployable** sur Netlify ou Vercel en 2 clics

---

## 📁 Structure du projet

```
src/
  components/
    Hero.jsx       ← Section d'accroche (nom, tagline, CTA)
    About.jsx      ← Présentation de l'entreprise + stats
    Services.jsx   ← Grille des prestations
    Gallery.jsx    ← Galerie de réalisations
    Contact.jsx    ← Formulaire de devis (FormSubmit)
    Footer.jsx     ← Pied de page
  data/
    siteData.js    ← ⭐ FICHIER PRINCIPAL À MODIFIER
  App.jsx          ← Assemblage des composants
  main.jsx         ← Point d'entrée
  index.css        ← Styles globaux
index.html         ← Template HTML (SEO)
```

---

## ✏️ Personnaliser le contenu

**Vous n'avez qu'un seul fichier à modifier : `src/data/siteData.js`**

```js
const siteData = {
  businessName: "Mon Entreprise",      // ← Nom affiché partout
  tagline: "Mon slogan accrocheur",
  phone: "06 00 00 00 00",
  email: "contact@monentreprise.fr",
  location: "Paris & Île-de-France",
  heroText: "Texte d'introduction...",

  about: {
    title: "Qui sommes-nous ?",
    text: "Description de l'entreprise...",
  },

  services: [
    { icon: "🪣", label: "Plomberie" },
    { icon: "🖌️", label: "Peinture" },
    // Ajoutez autant de services que souhaité
  ],

  gallery: [
    { title: "Titre photo 1", img: "https://url-de-votre-image.jpg" },
    // Recommandé : images 600×400px minimum
  ],

  contact: {
    title: "Demandez votre devis",
    text: "Disponible du lundi au vendredi…",
    formEmail: "votre@email.fr",  // ← Email qui reçoit les messages
  },
};
```

> ⚠️ Pour le formulaire de contact, **la première soumission** nécessite une confirmation d'email de FormSubmit. Consultez [formsubmit.co](https://formsubmit.co).

---

## 🚀 Lancer en développement

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173)

---

## 🏗️ Build de production

```bash
npm run build
```

Les fichiers optimisés sont générés dans le dossier `dist/`.

---

## ☁️ Déploiement

### Netlify (recommandé)
1. Connectez votre dépôt GitHub à [netlify.com](https://netlify.com)
2. Paramètres de build :
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
3. Cliquez sur **Deploy** ✅

### Vercel
1. Importez votre repo sur [vercel.com](https://vercel.com)
2. Vite est détecté automatiquement
3. Cliquez sur **Deploy** ✅

---

## 🎨 Personnaliser les styles

Les couleurs et espacements sont définis via des variables CSS dans `src/index.css` :

```css
:root {
  --color-primary: #2563eb;    /* Bleu principal */
  --color-accent:  #f59e0b;    /* Couleur d'accroche (ambre) */
  /* Modifiez ces valeurs pour changer toute la palette */
}
```

---

## 🔁 Dupliquer pour un autre artisan

1. Copiez l'intégralité du dossier
2. Modifiez uniquement `src/data/siteData.js`
3. (Optionnel) Ajustez `--color-primary` dans `index.css`
4. Déployez sur Netlify/Vercel

---

## 🛠️ Technologies utilisées

| Outil | Rôle |
|---|---|
| [Vite](https://vitejs.dev) | Build ultra-rapide |
| [React](https://react.dev) | Composants UI |
| CSS native | Styles (0 dépendances) |
| [FormSubmit](https://formsubmit.co) | Formulaire sans backend |
| [Picsum](https://picsum.photos) | Images placeholder |

---

*Template réalisé pour une utilisation libre et commerciale.*
