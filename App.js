import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import CarteProduit from "./components/CarteProduit";
import ModalProduit from "./components/ModalProduit";
import ModalObjectif from "./components/ModalObjectif";

export default function App() {
  const [recherche, setRecherche] = useState("");
  const [produits, setProduits] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [produitChoisi, setProduitChoisi] = useState(null);
  const [objectif, setObjectif] = useState(30);
  const [objectifVisible, setObjectifVisible] = useState(false);
  const [message, setMessage] = useState("");

  const chercherProduits = async () => {
    setChargement(true);
    setErreur("");
    try {
      const reponse = await fetch(
        "https://fr.openfoodfacts.org/cgi/search.pl?search_simple=1&json=1&page_size=30" +
          "&fields=code,product_name,brands,image_front_small_url,nutriments" +
          "&search_terms=" +
          encodeURIComponent(recherche),
        { headers: { "User-Agent": "BonneProteine/1.0 (projet etudiant)" } }
      );
      if (!reponse.ok) {
        throw new Error("Réponse invalide");
      }
      const donnees = await reponse.json();

      // on garde seulement les produits qui ont un nom, des protéines et des calories
      const liste = donnees.products
        .filter(
          (p) =>
            p.product_name &&
            p.nutriments &&
            p.nutriments.proteins_100g > 0 &&
            p.nutriments["energy-kcal_100g"] > 0
        )
        .map((p) => ({
          id: p.code,
          nom: p.product_name,
          marque: p.brands || "",
          image: p.image_front_small_url || "",
          proteines: Math.round(p.nutriments.proteins_100g * 10) / 10,
          kcal: Math.round(p.nutriments["energy-kcal_100g"]),
        }));
      setProduits(liste);
    } catch (e) {
      setErreur("Impossible de récupérer les produits. Vérifie ta connexion internet.");
    }
    setChargement(false);
  };

  // on attend que l'utilisateur arrête de taper avant d'appeler l'API,
  // sinon on ferait une requête à chaque lettre
  useEffect(() => {
    if (recherche.trim().length < 3) {
      setProduits([]);
      return;
    }
    setChargement(true);
    const minuteur = setTimeout(() => chercherProduits(), 800);
    return () => clearTimeout(minuteur);
  }, [recherche]);

  // le petit message en bas disparaît tout seul après 2 secondes
  useEffect(() => {
    if (message === "") {
      return;
    }
    const minuteur = setTimeout(() => setMessage(""), 2000);
    return () => clearTimeout(minuteur);
  }, [message]);

  const choisirObjectif = (valeur) => {
    setObjectif(valeur);
    setObjectifVisible(false);
    setMessage("Objectif : " + valeur + " g de protéines par repas");
  };

  const afficherContenu = () => {
    if (chargement) {
      return (
        <View style={styles.centre}>
          <ActivityIndicator size="large" color="black" />
          <Text style={styles.texteCentre}>Recherche en cours...</Text>
        </View>
      );
    }

    if (erreur !== "") {
      return (
        <View style={styles.centre}>
          <Text style={styles.texteErreur}>{erreur}</Text>
          <Pressable
            onPress={chercherProduits}
            style={({ pressed }) => [styles.bouton, pressed && styles.appuye]}
          >
            <Text>Réessayer</Text>
          </Pressable>
        </View>
      );
    }

    if (recherche.trim().length < 3) {
      return (
        <View style={styles.centre}>
          <Text style={styles.texteCentre}>
            Tape au moins 3 lettres.{"\n"}Exemples : skyr, whey, blanc de poulet
          </Text>
        </View>
      );
    }

    return (
      <FlatList
        data={produits}
        renderItem={({ item }) => (
          <CarteProduit produit={item} onPress={() => setProduitChoisi(item)} />
        )}
        keyExtractor={(item, index) => item.id + "-" + index}
        keyboardDismissMode="on-drag"
        ListEmptyComponent={<Text style={styles.texteCentre}>Aucun produit trouvé.</Text>}
      />
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />

        <Text style={styles.titre}>Bonne Protéine</Text>

        <Pressable
          onPress={() => setObjectifVisible(true)}
          style={({ pressed }) => [styles.boutonObjectif, pressed && styles.appuye]}
        >
          <Text>Objectif : {objectif} g</Text>
        </Pressable>

        <TextInput
          style={styles.saisie}
          placeholder="Rechercher un produit"
          value={recherche}
          onChangeText={(valeur) => setRecherche(valeur)}
          autoCorrect={false}
        />

        {afficherContenu()}

        {message !== "" && (
          <View style={styles.message}>
            <Text style={styles.texteMessage}>{message}</Text>
          </View>
        )}

        <ModalProduit
          produit={produitChoisi}
          objectif={objectif}
          onFermer={() => setProduitChoisi(null)}
        />

        <ModalObjectif
          visible={objectifVisible}
          objectif={objectif}
          onChoisir={choisirObjectif}
          onFermer={() => setObjectifVisible(false)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 15,
  },
  titre: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  boutonObjectif: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  saisie: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  centre: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  texteCentre: {
    fontSize: 16,
    color: "gray",
    textAlign: "center",
    marginTop: 10,
  },
  texteErreur: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
    marginBottom: 10,
  },
  bouton: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
  },
  appuye: {
    backgroundColor: "lightgray",
  },
  message: {
    position: "absolute",
    bottom: 30,
    left: 15,
    right: 15,
    backgroundColor: "black",
    padding: 15,
    alignItems: "center",
  },
  texteMessage: {
    color: "white",
    fontSize: 16,
  },
});
