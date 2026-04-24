# Le Jeu du Crush 🃏

Un jeu de cartes interactif pour soirée à deux — personnalisé avec vos prénoms, alternance stricte des tours, et mode osé activable.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **PWA** (installable sur téléphone)

## Structure

```
crush-game/
├── public/
│   └── manifest.json          # PWA manifest
├── src/
│   ├── app/
│   │   ├── globals.css        # Styles globaux + Tailwind
│   │   ├── layout.tsx         # Layout root avec meta PWA
│   │   └── page.tsx           # Page principale
│   ├── components/
│   │   ├── SetupScreen.tsx    # Écran de saisie des prénoms
│   │   ├── GameScreen.tsx     # Écran de jeu (cartes, filtres, toggle)
│   │   └── useGame.ts        # Hook de logique de jeu
│   └── data/
│       └── cards.ts           # Templates de cartes (72 cartes, 7 catégories)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Installation

```bash
# Cloner et installer
cd crush-game
npm install

# Lancer en dev
npm run dev
# → http://localhost:3000
```

## Déploiement

### Option 1 : Vercel (le plus simple)

1. Push le projet sur GitHub
2. Va sur [vercel.com](https://vercel.com)
3. Importe le repo → déploiement auto
4. Tu obtiens une URL type `crush-game.vercel.app`

### Option 2 : Ton Raspberry Pi (self-hosted)

```bash
# Build
npm run build

# Lancer en production
npm start
# → http://localhost:3000

# Avec PM2 pour que ça tourne en background
npm install -g pm2
pm2 start npm --name "crush-game" -- start
pm2 save
pm2 startup
```

Puis expose via Cloudflare Tunnel (que tu as déjà configuré) :

```bash
cloudflared tunnel route dns <tunnel-name> crush.ton-domaine.fr
```

### Option 3 : Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

Pour le standalone output, ajoute dans `next.config.js` :

```js
const nextConfig = {
  output: 'standalone',
};
```

## PWA (installer sur téléphone)

L'app est configurée en PWA. Une fois déployée :

1. Ouvre l'URL sur ton téléphone
2. **iOS** : Safari → Partager → "Sur l'écran d'accueil"
3. **Android** : Chrome → menu ⋮ → "Installer l'application"

L'app s'ouvre alors en plein écran comme une vraie app, sans barre de navigation.

> Note : tu devras générer des icônes `icon-192.png` et `icon-512.png` dans `/public/`. Un simple carré sombre avec un emoji 🃏 suffit.

## Personnalisation

### Ajouter des cartes

Édite `src/data/cards.ts` — ajoute des templates dans la catégorie souhaitée :

```typescript
// Dans templates.tension par exemple :
"{P}, est-ce que tu as déjà rêvé de {O} ?",
```

Placeholders disponibles :
- `{P}` → le joueur dont c'est le tour
- `{O}` → l'autre joueur
- `{P1}` → toujours le joueur 1
- `{P2}` → toujours le joueur 2

### Ajouter une catégorie

1. Ajoute le type dans `Category`
2. Ajoute les métadonnées dans `categoryMeta`
3. Ajoute les templates dans `templates`
4. Ajoute la catégorie dans `standardCategories` ou `oseCategories`
