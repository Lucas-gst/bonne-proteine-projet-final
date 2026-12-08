// combien de grammes de protéines pour 100 kcal
// plus c'est haut, plus le produit est intéressant
export const calculerScore = (produit) => {
  return (produit.proteines / produit.kcal) * 100;
};

export const donnerVerdict = (produit) => {
  const score = calculerScore(produit);

  if (score >= 8) {
    return { texte: "Validé", couleur: "green" };
  }
  if (score >= 4) {
    return { texte: "Ça passe", couleur: "orange" };
  }
  // le produit se dit protéiné alors qu'il ne l'est pas vraiment
  if (produit.nom.toLowerCase().includes("prot")) {
    return { texte: "Dessert déguisé", couleur: "red" };
  }
  return { texte: "Pas une source de prot", couleur: "gray" };
};

// règle de trois : si 100 g donnent X g de protéines,
// combien de grammes de produit pour atteindre l'objectif ?
export const calculerQuantite = (produit, objectif) => {
  const grammes = Math.round((objectif / produit.proteines) * 100);
  const kcal = Math.round((grammes * produit.kcal) / 100);
  return { grammes: grammes, kcal: kcal };
};
