import { NavigationContainer } from "@react-navigation/native";

import {
  createDrawerNavigator,
  DrawerItemList,
} from "@react-navigation/drawer";

import {
  View,
} from "react-native";

import {
  useContext,
} from "react";

import {
  ThemeContext,
} from "../context/ThemeContext";

import HomeScreen from "../screens/HomeScreen";
import ExpensesScreen from "../screens/ExpensesScreen";
import CalendarScreen from "../screens/CalendarScreen";
import SubscriptionsScreen from "../screens/SubscriptionsScreen";

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#00C853",
          },

          headerTintColor: "#FFFFFF",

          headerTitle: "",

          drawerStyle: {
            backgroundColor: darkMode
              ? "#1E1E1E"
              : "#1B5E20",
          },

          drawerActiveTintColor: "#00FF66",

          drawerInactiveTintColor: "#FFFFFF",

          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: "bold",
          },
        }}

        drawerContent={(props) => (
          <View
            style={{
              flex: 1,
              backgroundColor: darkMode
                ? "#1E1E1E"
                : "#1B5E20",
              paddingTop: 50,
            }}
          >
            <DrawerItemList {...props} />
          </View>
        )}
      >
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
        />

        <Drawer.Screen
          name="Gastos"
          component={ExpensesScreen}
        />

        <Drawer.Screen
          name="Calendário"
          component={CalendarScreen}
        />

        <Drawer.Screen
          name="Assinaturas"
          component={SubscriptionsScreen}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}