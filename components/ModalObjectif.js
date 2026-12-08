import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

const CHOIX = [20, 30, 40, 50];

const ModalObjectif = ({ visible, objectif, onChoisir, onFermer }) => {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onFermer}>
      <View style={styles.container}>
        <Text style={styles.titre}>Mon objectif</Text>
        <Text style={styles.texte}>Combien de grammes de protéines par repas ?</Text>

        {CHOIX.map((valeur) => (
          <Pressable
            key={valeur}
            onPress={() => onChoisir(valeur)}
            style={({ pressed }) => [
              styles.bouton,
              valeur === objectif && styles.boutonActif,
              pressed && styles.appuye,
            ]}
          >
            <Text style={valeur === objectif && styles.texteActif}>{valeur} g</Text>
          </Pressable>
        ))}

        <Pressable
          onPress={onFermer}
          style={({ pressed }) => [styles.bouton, styles.fermer, pressed && styles.appuye]}
        >
          <Text>Fermer</Text>
        </Pressable>
      </View>
    </Modal>
  );
};

export default ModalObjectif;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    paddingTop: 60,
  },
  titre: {
    fontSize: 26,
    fontWeight: "bold",
  },
  texte: {
    marginBottom: 15,
  },
  bouton: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
    marginBottom: 10,
  },
  boutonActif: {
    backgroundColor: "black",
  },
  texteActif: {
    color: "white",
  },
  appuye: {
    backgroundColor: "lightgray",
  },
  fermer: {
    alignItems: "center",
    marginTop: 20,
  },
});
