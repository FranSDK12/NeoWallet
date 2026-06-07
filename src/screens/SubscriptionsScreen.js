import {View,Text,StyleSheet,TextInput,TouchableOpacity,FlatList,} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {salvarAssinaturas,carregarAssinaturas,} from "../storage/storage";
import { Image } from "expo-image";

export default function SubscriptionsScreen() {

  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = hoje.getMonth();
  const [nome, setNome] = useState("");
  const [valor, setValor] = useState("");
  const [diaPagamento, setDiaPagamento] =
    useState("");

  const [assinaturas, setAssinaturas] =
    useState([]);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  async function carregarDados() {
    const dados =
      await carregarAssinaturas();

    setAssinaturas(dados);
  }

  async function adicionarAssinatura() {
    if (
      !nome ||
      !valor ||
      !diaPagamento
    )
      return;

    const novaAssinatura = {
  id: Date.now().toString(),
  nome,
  valor,
  diaPagamento,

  dataCriacao: new Date()
    .toLocaleDateString("en-CA")
    .slice(0, 7),
};

    const novaLista = [
      ...assinaturas,
      novaAssinatura,
    ];

    setAssinaturas(novaLista);

    await salvarAssinaturas(novaLista);


    setNome("");
    setValor("");
    setDiaPagamento("");
  }

  async function apagarAssinatura(id) {
    const novaLista = assinaturas.filter(
      (item) => item.id !== id
    );

    setAssinaturas(novaLista);

    await salvarAssinaturas(novaLista);
  }

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>
        Assinaturas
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

      <TextInput
        style={styles.input}
        placeholder="Nome"
        placeholderTextColor="#000000"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor"
        placeholderTextColor="#000000"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <TextInput
        style={styles.input}
        placeholder="Dia do pagamento"
        placeholderTextColor="#000000"
        keyboardType="numeric"
        value={diaPagamento}
        onChangeText={setDiaPagamento}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={adicionarAssinatura}
      >
        <Text style={styles.buttonText}>
          Adicionar Assinatura
        </Text>
      </TouchableOpacity>

      <FlatList
        data={assinaturas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>
                {item.nome}
              </Text>

              <Text style={styles.cardValue}>
                R$ {item.valor}
              </Text>

              <Text style={styles.cardDay}>
                Dia {item.diaPagamento}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() =>
                apagarAssinatura(item.id)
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
    padding: 20,
    backgroundColor: "#F5F5F5",
  },

  title: {
    color: "#F5F5F5",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#rgba(255,255,255,0.80)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#00C853",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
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

  cardDay: {
    color: "#000200",
    marginTop: 5,
    fontWeight: "bold",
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