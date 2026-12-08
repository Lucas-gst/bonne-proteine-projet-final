# Bonne Protéine

Je fais de la muscu et je me suis rendu compte que plein de produits marqués "protéiné" ont en fait peu de protéines et beaucoup de calories.
Avec cette appli on cherche un produit et elle dit si c'est une bonne source de protéines ou pas.
Elle dit aussi combien il faut en manger pour avoir 30 g de protéines par exemple.

## API

J'utilise l'API d'Open Food Facts : https://world.openfoodfacts.org

## Lancer le projet

git clone https://github.com/Lucas-gst/bonne-proteine-projet-final.git
cd bonne-proteine-projet-final
npm install
npx expo start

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

J'ai fait ce projet avec Claude, étape par étape, pour bien tout comprendre.
J'ai choisi le thème (la muscu et les protéines), et on a avancé ensemble : il écrivait le code avec moi et m'expliquait chaque partie en reprenant ce qu'on a vu en cours (useState, useEffect, FlatList, Modal, fetch...).
Moi j'ai testé chaque étape sur mon téléphone, j'ai demandé des changements quand ça ne me plaisait pas (le nom, le style plus simple, les textes des verdicts) et j'ai relu le code pour pouvoir l'expliquer.
