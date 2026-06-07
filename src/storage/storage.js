import AsyncStorage from "@react-native-async-storage/async-storage";

export async function salvarGastos(gastos) {
  try {
    await AsyncStorage.setItem(
      "gastos",
      JSON.stringify(gastos)
    );
  } catch (error) {
    console.log(error);
  }
}

export async function carregarGastos() {
  try {
    const dados = await AsyncStorage.getItem("gastos");

    return dados ? JSON.parse(dados) : [];
  } catch (error) {
    console.log(error);
    return [];
  }



}

export async function salvarAssinaturas(
  assinaturas
) {
  try {
    await AsyncStorage.setItem(
      "assinaturas",
      JSON.stringify(assinaturas)
    );
  } catch (error) {
    console.log(error);
  }
}

export async function carregarAssinaturas() {
  try {
    const dados = await AsyncStorage.getItem(
      "assinaturas"
    );

    return dados ? JSON.parse(dados) : [];
  } catch (error) {
    console.log(error);

    return [];
  }
}