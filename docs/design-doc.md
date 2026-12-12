# Boutique-sacs — design doc MVP (Ordre 1)

Statut : en attente d'approbation humaine. Aucun code, aucun scaffold et aucune
installation ne doivent suivre avant cette approbation.

- Projet : `boutique-sacs` (nom provisoire, à confirmer à l'approbation)
- Chemin : `C:\Users\biosa\Desktop\Code\boutique-sacs\`
- Nature : site e-commerce vitrine pour une boutique qui vend des sacs
- Mode : MVP, prototype sérieux et présentable, sans vente immédiate
- Juridiction : Sénégal, confirmée le 2026-12-12
- Gate juridique : niveau 0 en MVP (voir « Contraintes » ci-dessous)

## Intention et pourquoi

Il faut d'abord vérifier qu'une boutique de sacs peut être présentée de façon
claire et crédible en ligne : montrer des produits, expliquer ce que propose la
boutique et donner envie de continuer le parcours. Le MVP sert à valider cette
présentation avant d'investir dans une vraie vente.

Ce document tranche donc une seule question pour l'Ordre 1 : quelle forme
minimale permet de montrer un catalogue, une fiche produit et un panier simulé,
sans paiement réel, sans compte utilisateur et sans fausse identité ?

## Objectifs

- Présenter une boutique de sacs avec un catalogue lisible et des fiches
  produits de démonstration.
- Permettre à un visiteur de parcourir le catalogue, ouvrir une fiche, puis
  ajouter un article à un panier simulé et le retirer.
- Donner une base visuelle sérieuse, responsive et accessible, sur laquelle
  une décision pourra ensuite être prise (continuer, corriger ou passer à une
  vente réelle plus tard).
- Produire un aperçu vérifiable au moment de l'Ordre 2 et des ordres suivants :
  build reproductible et aperçu HTTP contrôlé avec Playwright.

## Non-objectifs

- Vendre en ligne pour de vrai pendant le MVP.
- Créer des comptes utilisateurs, des commandes ou des paiements.
- Publier de vrais liens vers des réseaux sociaux ou des institutions.
- Choisir maintenant la stack technique fine. Ce choix relève de l'Ordre 2,
  avec `architecture-design`, une fois ce document approuvé.

## Anti-objectifs

- Simuler un checkout qui laisse croire à un paiement réel.
- Présenter des photos libres de droits comme les produits réels de la
  boutique.
- Inventer un nom définitif, une gamme, des prix réels, une équipe ou des
  locaux que l'utilisateur n'a pas fournis.
- Lancer le logo avant l'approbation. L'identité sera créée seulement après,
  via `architecture-design/logo-designer`.

## Public visé

L'utilisateur n'a pas encore précisé la gamme ni le nom définitif de la
boutique. On formule donc le public avec prudence : des visiteurs qui
découvrent une boutique de sacs en ligne et comparent des modèles avant toute
décision d'achat future.

Le nom `boutique-sacs` reste provisoire. La gamme (par exemple sacs de ville,
sacs de soirée, sacs en cuir ou autres) et le ton visuel souhaité restent à
confirmer à l'approbation, sans bloquer la présente décision de périmètre.

## Approches envisagées

### A. Catalogue vitrine, fiches produits démo et panier simulé sans checkout

Le site montre un catalogue, des fiches produits de démonstration et un panier
que le visiteur peut remplir et vider. Il n'y a ni commande, ni paiement, ni
transmission de données de paiement.

Avantages : le parcours d'achat est testable de bout en bout, de la découverte
du produit au panier, sans backend de paiement ni compte. Le coût reste
maîtrisé pour un MVP.

Limites : le panier est une simulation. Il faudra l'étiqueter clairement comme
démo pour éviter toute confusion avec une vraie vente.

### B. Page d'accueil simple, sans catalogue structuré

Une seule page présente la boutique, quelques sacs en image et un contact
placeholder.

Avantages : réalisation la plus rapide et la plus simple.

Limites : elle ne prouve ni le catalogue, ni la fiche produit, ni le panier.
Si l'idée e-commerce se confirme ensuite, il faudra reconstruire l'essentiel
du parcours. Pour un projet présenté comme un site e-commerce vitrine, ce
choix serait trop pauvre pour décider.

### C. E-commerce complet avec backend et paiement réel

Cette approche ajoute comptes, commandes, base de données et paiement réel
(Mobile Money et/ou carte bancaire).

Elle est écartée pour le MVP : l'utilisateur a refusé tout paiement réel pour
l'instant, et cette approche dépasserait le périmètre retenu. Elle
déclencherait aussi une gate juridique supérieure, avec un PSP certifié et des
obligations à traiter avant tout code concerné. Elle pourra être réexaminée
seulement si le projet bascule en vente réelle.

### Recommandation

Retenir l'approche A, bornée au périmètre ci-dessous. Elle répond à l'intention
de départ (montrer une boutique de sacs crédible), reste dans les contraintes
acquises (aucun paiement réel, aucun compte, réseaux en placeholder) et laisse
une décision claire à prendre après l'aperçu : continuer vers une vente réelle
ou corriger la présentation.

## Périmètre MVP retenu

Pages et sections prévues :

1. Accueil : présentation courte de la boutique, sélection de sacs en vedette
   et accès au catalogue.
2. Catalogue : grille de produits de démonstration, avec un filtre simple si
   le nombre de produits le justifie (par exemple par catégorie provisoire).
   Sans filtre utile, le catalogue restera une simple grille triée.
3. Fiche produit démo : photo, nom provisoire du modèle, description courte,
   prix indicatif de démo seulement si l'utilisateur le confirme à
   l'approbation, et bouton d'ajout au panier simulé.
4. Panier démo : liste des articles ajoutés, quantités éventuelles, retrait
   d'un article et total indicatif. Aucun bouton de paiement, aucune commande.
5. À propos / contact : textes placeholder assumés, sans fausse équipe, sans
   faux locaux et sans vrai compte de réseau social.
6. Mentions légales : page prévue au niveau 0. L'obligation éventuelle de
   mentions légales au Sénégal sera vérifiée au moment de l'intégration. Ce
   design doc ne contient aucune rédaction juridique.

Éléments transverses attendus dès le MVP : navigation claire, affichage
responsive (mobile et ordinateur), textes lisibles, contrastes suffisants et
composants utilisables au clavier.

## Hors périmètre MVP

- Paiement réel, checkout, commandes et confirmation de commande.
- Comptes utilisateurs, connexion et historique d'achats.
- Backend de vente, stock réel et gestion de commandes.
- Vrais liens vers des réseaux sociaux ou des institutions.
- Logo et identité graphique définitive (après approbation seulement).
- Vidéo promotionnelle (aucune cible visuelle réelle pour l'instant).
- Dépôt GitHub, déploiement public et nom de domaine (accord explicite requis
  avant toute création ou publication).
- Rédaction juridique (gate niveau 0 pour l'instant).

## Contraintes

- Photos : uniquement des photos libres de droits autorisées (Unsplash,
  Pexels, Wikimedia Commons), créditées selon leur licence. Les crédits seront
  produits à l'étape d'intégration. Aucune photo personnelle n'a été fournie,
  et aucune photo du net ne doit être présentée comme un produit réel de la
  boutique.
- Réseaux sociaux : démo / placeholder uniquement. Aucun vrai compte, aucune
  fausse institution.
- Paiements : aucun paiement réel, aucune clé PSP, aucun secret côté
  frontend.
- Identité : pas de logo maintenant. L'identité sera créée après approbation
  du présent document, via `architecture-design/logo-designer`.
- Juridique : gate niveau 0 en MVP. Aucun déclencheur actuel (pas de paiement,
  pas de compte, pas de donnée personnelle annoncée, pas de vente réelle).
  Une seule vérification des mentions légales au Sénégal est prévue au moment
  de l'intégration. Si le projet bascule en vente réelle, paiements ou
  comptes, la gate devra être relevée avant le code concerné.
- Validation MVP visée pour les ordres suivants : build reproductible, puis
  aperçu HTTP vérifié avec Playwright. Le site n'existe pas encore à l'Ordre 1.
- Choix de stack : aucune stack fine n'est imposée ici. Toute recommandation
  technique datée et argumentée sera faite à l'Ordre 2 par
  `architecture-design`.

## Critères d'acceptation pour les ordres suivants

Ces critères serviront à valider le MVP quand il sera construit. Ils ne
prétendent pas que le site existe déjà.

1. Build : la commande de build documentée à l'Ordre 2 s'exécute sans erreur
   depuis un dossier propre, et le résultat est reproductible.
2. Aperçu : l'URL HTTP locale de démonstration répond sans erreur bloquante
   lors du contrôle Playwright (pages principales chargées, aucune page
   blanche sur l'accueil, le catalogue, une fiche produit et le panier démo).
3. Parcours panier : depuis une fiche produit, le visiteur peut ajouter un
   article au panier démo, voir cet article dans le panier, puis le retirer.
   Le panier n'envoie ni paiement ni commande.
4. Catalogue : chaque produit affiché au catalogue mène à sa fiche démo, et
   chaque fiche affiche un prix seulement si ce prix a été confirmé comme
   indicatif de démo à l'approbation.
5. Photos : 100 % des photos utilisées proviennent de sources libres de
   droits autorisées (Unsplash, Pexels, Wikimedia Commons) et chacune a un
   crédit conforme à sa licence, vérifiable dans le livrable.
6. Réseaux sociaux : aucun lien ne pointe vers un vrai compte. Les icônes ou
   liens éventuels sont des placeholders assumés et ne mènent pas vers un
   tiers réel.
7. Paiement : aucune page ne propose de payer, et le code du MVP ne contient
   ni clé PSP ni formulaire de carte bancaire.
8. Responsive et accessibilité : l'accueil, le catalogue, une fiche produit
   et le panier démo restent utilisables sur mobile et sur ordinateur, avec
   une navigation au clavier possible et des contrastes lisibles.
9. Mentions légales : la page prévue est présente, et la vérification niveau 0
   des mentions légales au Sénégal est consignée au moment de l'intégration,
   sans rédaction juridique anticipée ici.

## Risques

- Confusion entre démo et vraie vente : le panier simulé et les prix
  indicatifs éventuels doivent être étiquetés comme démonstration, faute de
  quoi un visiteur peut croire à un achat réel.
- Photos libres mal créditées : une licence non respectée peut imposer un
  retrait. Le risque est maîtrisé seulement si chaque crédit est vérifié à
  l'intégration.
- Périmètre qui glisse : ajouter paiement, comptes ou backend transformerait
  le MVP en projet complet et relèverait la gate juridique. Ce glissement
  doit passer par une nouvelle décision, pas par un ajout silencieux.
- Nom et gamme provisoires : si le nom `boutique-sacs`, la gamme ou les prix
  démo changent à l'approbation, les textes et le catalogue construits ensuite
  devront être alignés avant la première présentation.

Aucun de ces risques ne bloque la décision d'Ordre 1. Ils se traitent à
l'approbation ou aux ordres suivants, dans le périmètre ci-dessus.

## Questions restantes non bloquantes

À trancher à l'approbation :

- Nom définitif de la boutique (remplace-t-il `boutique-sacs` provisoire ?).
- Gamme de sacs présentée en démo (catégories provisoires).
- Prix indicatifs de démo : faut-il en afficher, et lesquels ? À défaut de
  confirmation, aucune fiche n'affichera de prix présenté comme réel.
- Ton visuel souhaité : sobre, artisanal, haut de gamme ou autre direction à
  préciser pour l'identité créée après approbation.

Ces questions ne bloquent pas l'approbation du périmètre. Elles seront
consignées avec la décision et transmises aux ordres suivants.

## Décision demandée à l'utilisateur

Merci de choisir l'une des trois réponses suivantes. Aucun travail de code ne
commencera avant cette réponse.

- Approuver : le périmètre MVP de l'approche A est accepté tel quel. Les
  points provisoires ci-dessous sont confirmés ou laissés en démo assumée, et
  l'Ordre 2 (plan détaillé, puis identité et design system) peut être lancé.
- Corriger : le périmètre convient dans son principe, mais des ajustements
  sont demandés (pages à ajouter ou retirer, ton visuel, gamme, prix démo).
  Le design doc sera amendé avant tout code.
- Refuser : le périmètre proposé ne convient pas. Le projet reste à l'Ordre 1,
  sans code, et une nouvelle approche devra être cadrée.

Points provisoires à confirmer à l'approbation :

- Nom provisoire : `boutique-sacs`.
- Gamme : non précisée par l'utilisateur pour l'instant ; catégories de
  démonstration à valider.
- Prix démo : aucun prix réel n'est confirmé ; afficher ou non des prix
  purement indicatifs de démonstration reste à décider.
- Photos : recherche de photos libres de droits autorisée (Unsplash, Pexels,
  Wikimedia Commons), avec crédits de licence à produire à l'intégration.
- Réseaux sociaux : placeholder / démo uniquement, aucun vrai compte.
- Paiements : aucun paiement réel en MVP.

## Validation de ce document

Ce fichier est le seul livrable de l'Ordre 1 pour `strategie-produit`. Sa
présence au chemin exact `C:\Users\biosa\Desktop\Code\boutique-sacs\docs\design-doc.md`
est vérifiée par un listing du dossier `docs` après écriture, consigné dans le
rapport de retour. Le site, lui, n'existe pas encore : il ne sera construit
qu'après approbation humaine.
