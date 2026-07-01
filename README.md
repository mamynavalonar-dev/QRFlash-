# QRFlash

Scanner et générateur de QR codes — projet React Native / Expo / TypeScript.

Voir [`cahier-des-charges.md`](./cahier-des-charges.md) pour le détail des
fonctionnalités et de l'architecture.

## Installation

Les versions des dépendances évoluent vite dans l'écosystème Expo : plutôt que
de faire confiance aveuglément aux numéros fixés dans `package.json`, laisse
Expo les corriger automatiquement.

```bash
npm install
npx expo install --fix
```

`expo install --fix` réaligne toutes les dépendances Expo/React Native sur des
versions mutuellement compatibles.

## Lancer le projet

```bash
npx expo start
```

Scanne le QR code affiché dans le terminal avec l'app **Expo Go** (iOS/Android)
pour tester directement sur ton téléphone — c'est indispensable ici puisque la
caméra ne fonctionne pas dans un simulateur classique sans caméra virtuelle.

## Vérifier les types

```bash
npm run typecheck
```

## Structure du projet

```
App.tsx                     Point d'entrée, navigation par onglets
src/
  screens/
    ScanScreen.tsx           Scan de QR code (caméra)
    GenerateScreen.tsx       Génération de QR code
    HistoryScreen.tsx        Historique des scans/générations
  context/HistoryContext.tsx État partagé de l'historique
  hooks/useScanHistory.ts    Logique de persistance (AsyncStorage)
  theme.ts                   Palette de couleurs
  types.ts                   Types partagés
assets/                      Icônes et splash screen (générés, à personnaliser)
scripts/generate_assets.py   Script Python (Pillow) ayant généré les icônes
```

Les icônes sont un simple motif généré par script (`python3 scripts/generate_assets.py`,
nécessite `pip install pillow`). Remplace-les par ta propre identité visuelle
quand tu seras prêt·e à publier l'app.

## Prochaines étapes suggérées

Suis le découpage proposé dans le cahier des charges (section 9) :
commence par vérifier que la navigation s'affiche, puis l'écran Scanner,
puis Générer, puis l'historique. Les fonctionnalités bonus (torche,
favoris, personnalisation du QR) sont volontairement laissées de côté.
