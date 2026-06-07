import {View,Text,TextInput,TouchableOpacity,FlatList,StyleSheet,} from "react-native";
import {useState,useCallback,} from "react";
import { useFocusEffect } from "@react-navigation/native";
import {salvarGastos,carregarGastos,} from "../storage/storage";
import { Image } from "expo-image";
export default function HomeScreen() {
  const [titulo, setTitulo] = useState("");
  const [valor, setValor] = useState("");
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

  async function adicionarGasto() {
    if (!titulo || !valor) return;

    const novoGasto = {
  id: Date.now().toString(),
  titulo,
  valor,
  data: new Date()
  .toLocaleDateString("en-CA"),
};

    const novaLista = [...gastos, novoGasto];

    setGastos(novaLista);

    await salvarGastos(novaLista);

    setTitulo("");
    setValor("");
  }

  async function apagarGasto(id) {
    const novaLista = gastos.filter(
      (item) => item.id !== id
    );

    setGastos(novaLista);

    await salvarGastos(novaLista);
  }

  return (
    <View style={{ flex: 1 }}>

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


      <Text style={styles.title}>
        NeoWallet
      </Text>

<TextInput
  style={styles.input}
  placeholder="Nome do gasto"
  placeholderTextColor="#000000"
  value={titulo}
  onChangeText={setTitulo}
/>

<TextInput
  style={styles.input}
  placeholder="Valor"
  placeholderTextColor="#000000"
  keyboardType="numeric"
  value={valor}
  onChangeText={setValor}
/>

      <TouchableOpacity
        style={styles.button}
        onPress={adicionarGasto}
      >
        <Text style={styles.buttonText}>
          Adicionar Gasto
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>
        Gastos Recentes
      </Text>

      <FlatList
        data={gastos}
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
    padding: 20,
    backgroundColor: "#F5F5F5",
  },


  title: {
  fontSize: 30,
  fontWeight: "bold",
  marginTop: 40,
  marginBottom: 20,
  color: "rgba(255,255,255,0.88)",
  textShadowColor: "rgba(0,0,0,0.5)",
  textShadowOffset: {
    width: 1,
    height: 1,
  },
  textShadowRadius: 5,
  paddingLeft: 10,
},

  input: {
  backgroundColor:"rgba(255,255,255,0.88)",
  width: "95%",
  padding: 16,
  marginVertical: 10,
  borderRadius: 16,
  alignSelf: "center",
  fontSize: 16,
  borderWidth: 1,
  borderColor:
    "rgba(255,255,255,0.3)",
},

  button: {
  backgroundColor: "#00C853",
  padding: 15,
  borderRadius: 14,
  alignItems: "center",
  marginBottom: 20,
  width: "95%",
  alignSelf: "center",
  shadowColor: "#000",
  shadowOffset: {
    width: 0,
    height: 4,
  },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  elevation: 5,
},
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },


  sectionTitle: {
    color: "#rgba(255, 255, 255, 0.89)",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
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