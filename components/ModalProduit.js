import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { calculerQuantite, donnerVerdict } from "../utils/proteines";

const ModalProduit = ({ produit, objectif, onFermer }) => {
  return (
    <Modal visible={produit !== null} animationType="slide" onRequestClose={onFermer}>
      {produit !== null && (
        <View style={styles.container}>
          <Text style={styles.nom}>{produit.nom}</Text>
          <Text style={styles.marque}>{produit.marque}</Text>

          <Text style={[styles.verdict, { color: donnerVerdict(produit).couleur }]}>
            {donnerVerdict(produit).texte}
          </Text>

          <Text>Protéines : {produit.proteines} g pour 100 g</Text>
          <Text>Calories : {produit.kcal} kcal pour 100 g</Text>

          <View style={styles.cadre}>
            <Text>
              Pour {objectif} g de protéines, il faut manger{" "}
              {calculerQuantite(produit, objectif).grammes} g de ce produit, soit{" "}
              {calculerQuantite(produit, objectif).kcal} kcal.
            </Text>
          </View>

          <Pressable
            onPress={onFermer}
            style={({ pressed }) => [styles.bouton, pressed && styles.appuye]}
          >
            <Text>Fermer</Text>
          </Pressable>
        </View>
      )}
    </Modal>
  );
};

export default ModalProduit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    paddingTop: 60,
  },
  nom: {
    fontSize: 22,
    fontWeight: "bold",
  },
  marque: {
    marginBottom: 15,
  },
  verdict: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  cadre: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginTop: 15,
    marginBottom: 15,
  },
  bouton: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
    alignItems: "center",
  },
  appuye: {
    backgroundColor: "lightgray",
  },
});
