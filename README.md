# Bonne Protéine

Je fais de la muscu et je me suis rendu compte que plein de produits marqués "protéiné" ont en fait peu de protéines et beaucoup de calories.
Avec cette appli on cherche un produit et elle dit si c'est une bonne source de protéines ou pas.
Elle dit aussi combien il faut en manger pour avoir 30 g de protéines (on peut changer l'objectif).

## API

J'utilise l'API d'Open Food Facts : https://world.openfoodfacts.org
Elle est gratuite et il n'y a pas besoin de clé.

## Lancer le projet

```
git clone https://github.com/Lucas-gst/bonne-proteine-projet-final.git
cd bonne-proteine-projet-final
npm install
npx expo start
```

Ensuite il faut scanner le QR code avec Expo Go (même wifi sur le téléphone et le PC).

## Captures

![recherche](screenshots/recherche.png)
![fiche](screenshots/fiche.png)
![objectif](screenshots/objectif.png)

## Comment je calcule

Je regarde combien il y a de grammes de protéines pour 100 kcal.
Si c'est 8 ou plus c'est "Validé", entre 4 et 8 c'est "Ça passe".
En dessous de 4, si le nom du produit contient "prot" c'est un "Dessert déguisé", sinon "Pas une source de prot".

## IA

J'ai utilisé Claude pour m'aider sur ce projet. Il m'a aidé à trouver l'idée et l'API, à créer le projet, et il a écrit la base du code des composants.
Ensuite il m'a expliqué chaque fichier pour que je comprenne. Moi j'ai testé sur mon téléphone, j'ai demandé des changements (le sujet, le nom, le style plus simple) et j'ai relu le code.
