# Portfolio AI Expert

Portfolio professionnel Next.js pour un expert en Intelligence Artificielle et Marketing Analytics.

## 🚀 Technologies

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Typography**: Inter & JetBrains Mono
- **Language**: TypeScript

## 📦 Installation

```bash
npm install
```

## 🛠️ Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🏗️ Structure du projet

```
├── app/
│   ├── layout.tsx         # Layout principal avec polices
│   ├── page.tsx          # Page d'accueil
│   └── globals.css       # Styles globaux
├── components/
│   ├── Navigation.tsx    # Barre de navigation
│   ├── ProjectCard.tsx   # Carte de projet
│   └── sections/
│       ├── Hero.tsx      # Section hero
│       ├── About.tsx     # Section à propos
│       ├── HybridStory.tsx # Marketing vs AI
│       ├── Projects.tsx  # Section projets
│       └── Contact.tsx   # Section contact
└── data/
    └── projects.ts       # Configuration des projets
```

## ✨ Fonctionnalités

- ✅ Single Page Application avec Smooth Scroll
- ✅ Navigation responsive avec menu mobile
- ✅ Dark mode sophistiqué
- ✅ Section "Hybrid Storytelling" (Marketing vs AI)
- ✅ Showcase de projets avec métriques
- ✅ Configuration JSON pour les projets
- ✅ Design inspiré de Linear/Vercel
- ✅ Mobile-first & fully responsive

## 📝 Personnalisation

### Modifier les projets

Éditez le fichier `data/projects.ts` pour ajouter ou modifier vos projets.

### Changer les couleurs

Modifiez les classes Tailwind dans les composants ou ajustez `tailwind.config.ts`.

### Ajouter des sections

Créez un nouveau composant dans `components/sections/` et importez-le dans `app/page.tsx`.

## 🚀 Déploiement

```bash
npm run build
npm start
```

Déployez facilement sur [Vercel](https://vercel.com) en connectant votre repository GitHub.

## 📄 Licence

MIT
