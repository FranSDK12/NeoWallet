import {View,Text,StyleSheet,FlatList,TouchableOpacity,} from "react-native";

import { useState, useCallback } from "react";

import { useFocusEffect } from "@react-navigation/native";

import {carregarGastos,salvarGastos,} from "../storage/storage";

import { Image } from "expo-image";

export default function ExpensesScreen() {
  const [gastos, setGastos] = useState([]);

  useFocusEffect(
  useCallback(() => {
    carregarDados();
  }, [])
);

  async function carregarDados() {
    const dados = await carregarGastos();
    setGastos(dados);
  }

  async function apagarGasto(id) {
    const novaLista = gastos.filter(
      (item) => item.id !== id
    );

    setGastos(novaLista);

    await salvarGastos(novaLista);
  }

  const mesAtual = new Date()
  .toLocaleDateString("en-CA")
  .slice(0, 7);

const gastosMesAtual =
  gastos.filter(
    (item) =>
      item.data &&
      item.data.startsWith(
        mesAtual
      )
  );

const totalGasto =
  gastosMesAtual.reduce(
    (total, item) =>
      total + Number(item.valor),
    0
  );

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>
        Todos os Gastos
      </Text>
      

<Image
  source={require("../../assets/gifs/background_fixed.jpg")}
  style={{
    position: "absolute",
    width: "100%",
    height: "100%",
    zIndex: -1,
  }}
  contentFit="cover"
/>

<View
  style={{
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor:
      "rgba(255,255,255,0.10)",

    zIndex: -1,
  }}
/>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>
          Total Gasto
        </Text>

        <Text style={styles.totalValue}>
          R$ {totalGasto.toFixed(2)}
        </Text>
      </View>

      <FlatList
       data={gastosMesAtual}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>
                {item.titulo}
              </Text>

              <Text style={styles.cardValue}>
                R$ {item.valor}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() =>
                apagarGasto(item.id)
              }
            >
              <Text style={styles.deleteText}>
                X
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  title: {
    color: "#F5F5F5",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
  },

  totalCard: {
    backgroundColor: "#4CAF50",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  totalLabel: {
    color: "#F5F5F5",
    fontSize: 16,
  },

  totalValue: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 10,
  },

  card: {
   backgroundColor: "#rgba(255,255,255,0.80)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  cardValue: {
    color: "#666",
    marginTop: 5,
  },

  deleteButton: {
    backgroundColor: "#FF5252",
    width: 35,
    height: 35,
    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",
  },

  deleteText: {
    color: "#fff",
    fontWeight: "bold",
  },
});