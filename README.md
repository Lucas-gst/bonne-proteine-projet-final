# Bonne Protéine

Une application pour savoir si un produit est vraiment une bonne source de protéines, ou juste un dessert déguisé qui se fait passer pour un produit protéiné.
Tu cherches un produit (skyr, barre protéinée, biscuit...), l'application compare ses protéines à ses calories et te donne un verdict.
Elle te dit aussi combien il faut en manger pour atteindre ton objectif de protéines par repas, et combien de calories ça représente.

## L'API utilisée

[Open Food Facts](https://world.openfoodfacts.org/), une base de données collaborative de produits alimentaires (gratuite, sans clé).

## Installer et lancer le projet

```bash
git clone https://github.com/Lucas-gst/bonne-proteine-projet-final.git
cd bonne-proteine-projet-final
npm install
npx expo start
```

Puis scanner le QR code avec l'application **Expo Go** (le téléphone et l'ordinateur doivent être sur le même Wi-Fi).

## Captures d'écran

| Recherche | Fiche produit | Mon objectif |
| --- | --- | --- |
| ![Recherche](screenshots/recherche.png) | ![Fiche](screenshots/fiche.png) | ![Objectif](screenshots/objectif.png) |

## Le calcul

On regarde combien de grammes de protéines le produit apporte pour 100 kcal :

- 8 g ou plus : « Validé »
- entre 4 et 8 g : « Ça passe »
- moins de 4 g : « Dessert déguisé » si le produit se dit protéiné, sinon « Pas une source de prot »

## Organisation du code

- `App.js` : l'écran principal, la recherche et l'appel à l'API
- `components/CarteProduit.js` : un produit dans la liste
- `components/ModalProduit.js` : la fiche d'un produit
- `components/ModalObjectif.js` : le choix de l'objectif de protéines
- `utils/proteines.js` : le calcul du verdict et des quantités

## Utilisation de l'IA

J'ai utilisé Claude (IA d'Anthropic) pendant tout le projet :

- pour relire le sujet et repérer les exigences à ne pas oublier ;
- pour mettre en place le projet Expo ;
- pour trouver une idée à partir de ma passion (la muscu) et une API gratuite sans clé ;
- pour générer la base du code des composants, dans le style du cours ;
- pour m'expliquer chaque fichier pas à pas.

J'ai testé l'application sur mon téléphone, demandé des modifications (sujet, nom, design plus sobre) et relu le code pour être capable d'expliquer chaque ligne.
