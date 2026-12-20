# Portfolio de Mohamed Amine El Gaouej

Le site est en ligne sur [emohamedd.vercel.app](https://emohamedd.vercel.app), en français et en anglais.

Lyon programmait ses métiers à tisser avec des cartes perforées bien avant les ordinateurs. Le site reprend cette idée : une étoffe de soie en 3D montre d'abord mon portrait, puis se retisse pour chaque projet pendant le défilement.

## Ce qu'il y a dedans

- **L'étoffe** (`lib/loom.ts`) : une simulation de tissu (intégration de Verlet, 1 209 points) et un shader qui dessine chaque fil. On peut l'attraper à la souris. Elle se fige si le système demande moins d'animations, et de simples images la remplacent sans WebGL.
- **Les cartes perforées** (`components/Card.tsx`) : les trous codent le nom du projet, un caractère par colonne, en ASCII sur 8 bits.
- **Un lien personnel** : `/fr?pour=Nom` tisse le nom d'une entreprise dans l'étoffe.
- **Les textes** (`lib/content.ts`) : tout le contenu, dans les deux langues, au même endroit.

## Lancer le projet

```bash
npm install
npm run dev
```

Next.js 16, React 19, TypeScript et Three.js. Illustrations brodées générées avec Gemini.
