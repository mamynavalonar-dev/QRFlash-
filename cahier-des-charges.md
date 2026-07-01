# Cahier des charges — QRFlash

Application mobile de scan et de génération de QR codes.

## 1. Contexte et objectif

QRFlash est une application React Native (Expo) permettant de :
- scanner un QR code avec l'appareil photo et agir sur son contenu,
- générer un QR code à partir d'un texte ou d'une URL,
- conserver un historique local des scans et générations.

L'objectif secondaire est pédagogique : ce projet sert de premier contact avec les
API natives d'Expo (caméra, presse-papiers, partage, stockage local) pour un
développeur déjà à l'aise avec React côté web.

## 2. Public cible

- Utilisateur final : toute personne souhaitant scanner/générer des QR codes
  rapidement, sans publicité ni compte à créer.
- Contexte d'apprentissage : développeur découvrant React Native via un projet
  concret et de taille réduite.

## 3. Périmètre fonctionnel (MVP)

| # | Fonctionnalité | Description |
|---|---|---|
| F1 | Scanner un QR code | Ouverture caméra, détection automatique, arrêt du scan une fois un code lu |
| F2 | Agir sur le résultat | Ouvrir le lien si c'est une URL, copier le texte, relancer un scan |
| F3 | Générer un QR code | Saisie libre de texte/URL → génération d'un QR code affiché à l'écran |
| F4 | Partager un QR généré | Export de l'image du QR code via le partage natif du téléphone |
| F5 | Historique | Liste chronologique des scans et générations, persistée localement |

## 4. Fonctionnalités bonus (hors MVP, pistes d'évolution)

- Activation de la torche pendant le scan
- Choix de la couleur / du logo intégré au QR généré
- Marquage de certains éléments en favoris
- Export de l'historique au format CSV ou texte

## 5. Écrans et navigation

Navigation par onglets en bas d'écran (bottom tabs), trois écrans :

1. **Scanner** — vue caméra plein écran avec un cadre de visée, carte de résultat
   qui apparaît en bas de l'écran une fois un code détecté.
2. **Générer** — champ de saisie, bouton de génération, aperçu du QR code,
   bouton de partage.
3. **Historique** — liste des éléments scannés/générés (icône, contenu, date),
   avec possibilité de tout effacer.

## 6. Exigences non fonctionnelles

- Gestion propre des permissions caméra (état "non demandé", "refusé", "accordé")
- Fonctionnement hors-ligne, à l'exception de l'ouverture d'un lien scanné
- Compatible iOS et Android via Expo Go
- Code TypeScript en mode strict, sans `any` implicite
- Architecture simple : un hook + un contexte pour l'état partagé (historique)

## 7. Stack technique retenue

- **Expo SDK 56** / React Native 0.85 / React 19.2
- **TypeScript**
- `expo-camera` (composant `CameraView`) — scan de QR code
- `react-native-qrcode-svg` — génération de QR code
- `react-native-view-shot` — capture du QR généré en image partageable
- `expo-sharing` — partage natif
- `expo-clipboard` — copie du contenu scanné
- `@react-navigation/native` + `@react-navigation/bottom-tabs` — navigation
- `@react-native-async-storage/async-storage` — persistance locale de l'historique

## 8. Modèle de données

```ts
type HistoryItemType = 'scan' | 'generate';

interface HistoryItem {
  id: string;          // identifiant unique
  type: HistoryItemType;
  content: string;     // texte ou URL scanné(e)/généré(e)
  createdAt: string;   // date ISO 8601
}
```

Stocké sous forme de tableau JSON dans AsyncStorage, clé `@qrflash/history`.

## 9. Découpage en étapes de développement

1. Squelette du projet : navigation à 3 onglets, thème visuel de base
2. Écran Scanner fonctionnel (permissions + lecture de QR codes)
3. Écran Générer fonctionnel (saisie + affichage du QR)
4. Historique + persistance AsyncStorage, partagé entre les écrans via contexte
5. Partage du QR généré + finitions visuelles
6. (Bonus) Torche, favoris, personnalisation du QR

## 10. Critères de succès (Definition of Done)

- Le scan d'un QR code réel fonctionne sur un appareil physique via Expo Go
- Le QR généré par l'app est bien lisible par une autre application de scan
- L'historique persiste après fermeture/réouverture de l'application
- `npx tsc --noEmit` ne remonte aucune erreur
- Aucune fonctionnalité ne nécessite de connexion réseau (hors ouverture de lien)
