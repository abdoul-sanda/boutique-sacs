# Boutique-sacs — site vitrine de démonstration (MVP)

Site vitrine de démonstration (`boutique-sacs`) construit avec Vite, React et
TypeScript. Catalogue de 8 modèles démo, fiches produits démo et panier
simulé sans envoi : aucun achat réel n'est possible sur cette page.

## Prérequis

- Node.js LTS (version relevée par la tâche 6 du plan) et npm.

## Installation

Depuis la racine du projet (`C:\Users\biosa\Desktop\Code\boutique-sacs\`) :

```powershell
npm ci
```

## Commandes

```powershell
npm run dev       # serveur de développement Vite
npm run build     # vérification TypeScript (tsc -b) puis build statique dans dist/
npm run preview   # aperçu du build sur http://127.0.0.1:4173/
```

## Limites de la démonstration

- Aucun backend, aucun compte, aucun paiement, aucun envoi de données :
  le panier est simulé en mémoire et les prix sont des prix démo indicatifs
  (boutique fictive).
- Aucun secret ni clé d'API, aucun fichier `.env`, aucune police distante,
  aucun service tiers au runtime.
- Les réseaux sociaux sont des placeholders « démo » sans lien vers un vrai
  compte.
- Les photos sont des visuels libres Pexels illustratifs (crédits dans la
  vue Crédits photos et le pied de page, registre : `docs/photos-licences.md`) ;
  elles ne représentent pas des produits réels de la boutique.
- Mentions légales, CGU et politique de confidentialité : zones « à
  compléter avant toute mise en production » (niveau juridique 0, aucune
  rédaction légale dans ce MVP).
