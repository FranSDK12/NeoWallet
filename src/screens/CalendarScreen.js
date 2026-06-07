import { View, Text, StyleSheet, FlatList } from "react-native";
import { useState, useCallback, useContext } from "react";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useFocusEffect } from "@react-navigation/native";
import { carregarGastos, carregarAssinaturas } from "../storage/storage";
import { Image } from "expo-image";
import { ThemeContext } from "../context/ThemeContext";

LocaleConfig.locales["pt-br"] = {
  monthNames: [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ],
  monthNamesShort: [
    "Jan.", "Fev.", "Mar.", "Abr.", "Mai.", "Jun.",
    "Jul.", "Ago.", "Set.", "Out.", "Nov.", "Dez.",
  ],
  dayNames: [
    "Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado",
  ],
  dayNamesShort: ["Dom.", "Seg.", "Ter.", "Qua.", "Qui.", "Sex.", "Sáb."],
  today: "Hoje",
};

LocaleConfig.defaultLocale = "pt-br";

export default function CalendarScreen() {
  const { darkMode } = useContext(ThemeContext);

  const [gastos, setGastos] = useState([]);
  const [assinaturas, setAssinaturas] = useState([]);
  const [diaSelecionado, setDiaSelecionado] = useState("");
  const [mesSelecionado, setMesSelecionado] = useState(
    new Date().toLocaleDateString("en-CA").slice(0, 7)
  );

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  async function carregarDados() {
    const dados = await carregarGastos();
    const assinaturasSalvas = await carregarAssinaturas();

    setGastos(dados);
    setAssinaturas(assinaturasSalvas);
  }

  function gerarDatasMarcadas() {
    const marcados = {};

    gastos.forEach((gasto) => {
      if (gasto.data) {
        marcados[gasto.data] = {
          marked: true,
          dotColor: "#21f32c",
        };
      }
    });

    assinaturas.forEach((assinatura) => {
      if (assinatura.dataCriacao > mesSelecionado) return;

      const [ano, mes] = mesSelecionado.split("-");
      const dia = assinatura.diaPagamento.toString().padStart(2, "0");
      const data = `${ano}-${mes}-${dia}`;

      marcados[data] = {
        ...(marcados[data] || {}),
        marked: true,
        dotColor: "#4CAF50",
      };
    });

    if (diaSelecionado) {
      marcados[diaSelecionado] = {
        ...(marcados[diaSelecionado] || {}),
        selected: true,
        selectedColor: "#21f375",
      };
    }

    return marcados;
  }

  const gastosDoDia = gastos.filter((item) => item.data === diaSelecionado);

  const assinaturasDoDia = assinaturas.filter((item) => {
    if (item.dataCriacao > mesSelecionado) return false;

    const dia = item.diaPagamento.toString().padStart(2, "0");

    return diaSelecionado.endsWith(`-${dia}`);
  });

  const totalGastosDia = gastosDoDia.reduce(
    (total, item) => total + Number(item.valor),
    0
  );

  const totalAssinaturasDia = assinaturasDoDia.reduce(
    (total, item) => total + Number(item.valor),
    0
  );

  const totalDia = totalGastosDia + totalAssinaturasDia;

  const gastosDoMes = gastos.filter(
    (item) => item.data && item.data.startsWith(mesSelecionado)
  );

  const totalGastosMes = gastosDoMes.reduce(
    (total, item) => total + Number(item.valor),
    0
  );

  const totalAssinaturasMes = assinaturas
    .filter((item) => item.dataCriacao && item.dataCriacao <= mesSelecionado)
    .reduce((total, item) => total + Number(item.valor), 0);

  const totalMes = totalGastosMes + totalAssinaturasMes;

  return (
    <View style={styles.screen}>
      <Image
        source={require("../../assets/gifs/background_fixed.jpg")}
        style={styles.background}
        contentFit="cover"
      />

      <View
        style={[
          styles.overlay,
          {
            backgroundColor: darkMode
              ? "rgba(0,0,0,0.55)"
              : "rgba(0,0,0,0.10)",
          },
        ]}
      />

      <Text style={styles.title}>Calendário Financeiro</Text>

      <View style={styles.totalMesCard}>
        <Text style={styles.totalMesLabel}>Total gasto no mês</Text>
        <Text style={styles.totalMesValue}>R$ {totalMes.toFixed(2)}</Text>
      </View>

      <View style={styles.calendarBox}>
        <Calendar
          locale="pt-br"
          markedDates={gerarDatasMarcadas()}
          onDayPress={(day) => setDiaSelecionado(day.dateString)}
          onMonthChange={(month) => {
            const mes = `${month.year}-${String(month.month).padStart(2, "0")}`;
            setMesSelecionado(mes);
            setDiaSelecionado("");
          }}
          theme={{
            calendarBackground: darkMode ? "#37474F" : "#2c5428",
            backgroundColor: darkMode ? "#37474F" : "#2c5428",
            dayTextColor: "#FFFFFF",
            monthTextColor: "#FFFFFF",
            textSectionTitleColor: "#A5D6A7",
            todayTextColor: "#00C853",
            selectedDayBackgroundColor: "#00C853",
            selectedDayTextColor: "#FFFFFF",
            arrowColor: "#00C853",
            textDisabledColor: darkMode ? "#777777" : "#CCCCCC",
            textDayFontSize: 13,
            textMonthFontSize: 17,
            textDayHeaderFontSize: 12,
          }}
        />
      </View>

      <View style={styles.dayInfo}>
        <Text style={styles.subtitle}>Gastos do Dia</Text>
        <Text style={styles.dayTotal}>Total: R$ {totalDia.toFixed(2)}</Text>
      </View>

      {gastosDoDia.length === 0 && assinaturasDoDia.length === 0 ? (
        <Text style={styles.empty}>Nenhum gasto neste dia</Text>
      ) : (
        <FlatList
          data={[...gastosDoDia, ...assinaturasDoDia]}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.titulo || item.nome}</Text>
              <Text style={styles.cardValue}>R$ {item.valor}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
  },

  background: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: "120%",
  height: "120%",
},

  overlay: {
    position: "absolute",
    width: "120%",
    height: "120%",
  },

  title: {
    color: "#F5F5F5",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 12,
  },

  totalMesCard: {
    backgroundColor: "rgba(76,175,80,0.88)",
    padding: 14,
    borderRadius: 15,
    marginBottom: 8,
  },

  totalMesLabel: {
    color: "#F5F5F5",
    fontSize: 14,
  },

  totalMesValue: {
    color: "#F5F5F5",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 4,
  },

  calendarBox: {
  transform: [{ scale: 0.84 }],
  marginTop: -32,
  marginBottom: -65,
  alignSelf: "center",
  width: "110%",
  marginLeft: -2,
  borderRadius: 18,
  overflow: "hidden",
},

  dayInfo: {
    flexDirection: "column",
    alignItems: "flex-start",
    marginTop: 40,
    marginBottom: 10,
  },

  subtitle: {
    color: "#F5F5F5",
    fontSize: 20,
    fontWeight: "bold",
  },

  dayTotal: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#F5F5F5",
    marginTop: 4,
  },

  empty: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.85)",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111",
  },

  cardValue: {
    color: "#2E7D32",
    marginTop: 5,
    fontWeight: "bold",
  },
});