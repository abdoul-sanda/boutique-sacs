# Boutique Sacs — PROJET.md

Mémoire du projet relue en début de session et à l'Ordre 1. Aucune question
déjà tranchée ci-dessous ne doit être reposée.

## Identification

- Nom de dossier projet (provisoire, à confirmer à l'approbation) : `boutique-sacs`
- Chemin : `C:\Users\biosa\Desktop\Code\boutique-sacs\`
- Livrables officiels : `C:\Users\biosa\Desktop\Code\boutique-sacs\Livrables-Démos\`
- Nature : site e-commerce vitrine pour une boutique qui vend des sacs
- Objectif MVP : prototype sérieux et présentable, sans vente immédiate

## Mode retenu

- Mode : **MVP** (prototype / POC), choisi le 2026-12-12
- Gate allégée, gate juridique niveau 0 par défaut
- Bâtiments actifs limités en MVP : 01 allégé (stratégie), 02, 03 et 05 (preview)
- Validation MVP visée : build reproductible + aperçu HTTP vérifié (Playwright)
- `STANDARD` complet et sa checklist 17 restent la cible si le projet passe en production réelle

## Juridiction

- Juridiction : **Sénégal**
- Confirmée le : 2026-12-12 (gate de qualification, réponse utilisateur)
- Ordre proposé rappelé à l'utilisateur : Sénégal, UEMOA, BCEAO, Bénin, Afrique de l'Ouest
- Ne pas reposer cette question pour ce projet.

## Gate de qualification (réponses du 2026-12-12)

- Q1 Monétisation / sérieux : **site sérieux sans vente immédiate**
- Q2 Paiements : **aucun paiement réel pour l'instant** (ni Mobile Money, ni carte)
- Q3 Réseaux sociaux / institution : **démo / placeholder**, aucun vrai compte
- Q4 Photos : **photos libres de droits autorisées** (Unsplash, Pexels, Wikimedia
  Commons), à créditer selon licence ; aucune photo personnelle fournie
- Logo : **pas de logo — identité à créer**, seulement après approbation humaine
  du design doc, via `architecture-design/logo-designer`
- Panel Shark : **refusé** par l'utilisateur (« Non, passer directement »), ne pas relancer
- Founder : **refusé** par l'utilisateur (« Non, poursuivre directement »), ne pas relancer

## Gate juridique

- Niveau retenu en MVP : **0** (contrôle minimal, défaut MVP)
- Déclencheur : aucun pour l'instant — pas de paiement, pas de compte utilisateur,
  pas de vente réelle, pas de donnée personnelle annoncée
- Conséquence niveau 0 : une seule vérification (obligation de mentions légales
  au Sénégal) au moment de l'intégration ; aucune rédaction juridique mobilisée
  tant qu'aucun déclencheur niveau 1 ou 2 n'apparaît
- Si le projet bascule en vente réelle, paiements ou comptes : remonter le niveau
  de gate avant tout code concerné (juridiction Sénégal déjà acquise)

## Décisions permanentes

1. Aucun code, scaffold ou installation avant approbation humaine du design doc (Ordre 1).
2. Aucun paiement réel, aucune clé PSP, aucun secret dans le frontend.
3. Réseaux sociaux en placeholder assumé ; aucune fausse identité institutionnelle.
4. Photos : uniquement libres de droits, créditées par `data-ia-documentation/tech-writer`
   (propriété licence) avec intégration `architecture-design/ui-ux-designer` +
   `developpement/frontend-web` aux étapes suivantes. Jamais de fausse photo
   d'équipe, de locaux ou de produits réels présentée comme réelle.
5. Logo à créer après approbation uniquement ; le checkpoint concepts du skill
   `logo-design` est fusionné avec l'approbation du design doc.
6. Dépôt GitHub privé : création seulement après accord explicite de
   l'utilisateur (notification Windows + outil `question`), puis
   `gh repo create boutique-sacs --private` et remote `origin`. En attente.
7. Ordre 6 vidéo : seulement dès qu'une cible visuelle réelle vérifiable existe.

## Jalons

- 2026-12-12 — Ordre 1 lancé : gate posée et répondue, mode MVP, juridiction Sénégal.
- 2026-12-12 — Design doc Ordre 1 produit par `strategie-produit` dans
  `docs\design-doc.md` (13 488 octets, 266 lignes, vérifié par Mythos).
  Recommandation : approche A (catalogue vitrine, fiches démo, panier simulé
  sans checkout). Aucun code écrit.
- En attente — Approbation humaine du design doc (approuver / corriger / refuser)
  et décision sur les points provisoires : nom `boutique-sacs`, gamme, prix démo,
  ton visuel. Dépôt GitHub privé : accord explicite toujours en attente.
