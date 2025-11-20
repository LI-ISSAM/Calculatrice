import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

export default function App() {
  // États pour les valeurs saisies
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");

  // État pour stocker l'opération sélectionnée (+, -, *, /)
  const [operation, setOperation] = useState(null);

  // État pour afficher le résultat
  const [result, setResult] = useState("");

  // Fonction pour effectuer le calcul
  const calculer = () => {
    const num1 = parseFloat(val1); // conversion en nombre
    const num2 = parseFloat(val2);

    // Vérification si les valeurs sont valides
    if (isNaN(num1) || isNaN(num2) || !operation) {
      setResult("Erreur : valeurs ou opération invalide");
      return;
    }

    let res = 0;

    // Vérifier l'opération choisie
    if (operation === "+") res = num1 + num2;
    if (operation === "-") res = num1 - num2;
    if (operation === "*") res = num1 * num2;

    // Division avec vérification
    if (operation === "/") {
      if (num2 === 0) {
        setResult("Erreur : division par zéro");
        return;
      }
      res = num1 / num2;
    }

    // Afficher le résultat
    setResult("Résultat : " + res);
  };

  // Fonction Clear pour tout réinitialiser
  const clearAll = () => {
    setVal1("");
    setVal2("");
    setOperation(null);
    setResult("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Calculatrice</Text>

      {/* Champ de saisie 1 */}
      <TextInput
        style={styles.input}
        placeholder="Valeur 1"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      {/* Champ de saisie 2 */}
      <TextInput
        style={styles.input}
        placeholder="Valeur 2"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      {/* Boutons d'opérations */}
      <View style={styles.row}>
        <Pressable style={styles.btn} onPress={() => setOperation("+")}>
          <Text style={styles.btnText}>+</Text>
        </Pressable>

        <Pressable style={styles.btn} onPress={() => setOperation("-")}>
          <Text style={styles.btnText}>-</Text>
        </Pressable>

        <Pressable style={styles.btn} onPress={() => setOperation("*")}>
          <Text style={styles.btnText}>*</Text>
        </Pressable>

        {/* Nouveau bouton division */}
        <Pressable style={styles.btn} onPress={() => setOperation("/")}>
          <Text style={styles.btnText}>/</Text>
        </Pressable>
      </View>

      {/* Bouton pour effectuer le calcul */}
      <Pressable style={styles.calcBtn} onPress={calculer}>
        <Text style={styles.calcText}>Calculer</Text>
      </Pressable>

      {/* Affichage du résultat */}
      {result !== "" && (
        <Text style={styles.result}>{result}</Text>
      )}

      {/* Bouton Clear */}
      <Pressable style={styles.clearBtn} onPress={clearAll}>
        <Text style={styles.clearText}>Clear</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginVertical: 10,
    fontSize: 18,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  btn: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    width: 60,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  calcBtn: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
  },
  calcText: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  result: {
    fontSize: 22,
    textAlign: "center",
    marginVertical: 15,
    fontWeight: "bold",
  },
  clearBtn: {
    backgroundColor: "red",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  clearText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
  },
});
