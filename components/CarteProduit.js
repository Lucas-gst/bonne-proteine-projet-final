import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { donnerVerdict } from "../utils/proteines";

const CarteProduit = ({ produit, onPress }) => {
  const verdict = donnerVerdict(produit);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.carte, pressed && styles.appuye]}
    >
      {produit.image !== "" ? (
        <Image source={{ uri: produit.image }} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={styles.image} />
      )}

      <View style={styles.infos}>
        <Text style={styles.nom}>{produit.nom}</Text>
        <Text>{produit.marque}</Text>
        <Text>
          {produit.proteines} g prot. / {produit.kcal} kcal
        </Text>
        <Text style={[styles.verdict, { color: verdict.couleur }]}>{verdict.texte}</Text>
      </View>
    </Pressable>
  );
};

export default CarteProduit;

const styles = StyleSheet.create({
  carte: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 10,
  },
  appuye: {
    backgroundColor: "lightgray",
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
  },
  infos: {
    flex: 1,
  },
  nom: {
    fontSize: 16,
    fontWeight: "bold",
  },
  verdict: {
    fontWeight: "bold",
    marginTop: 5,
  },
});
