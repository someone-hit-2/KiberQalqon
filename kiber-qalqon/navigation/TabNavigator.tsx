import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import DashboardScreen from "../screens/DashboardScreen";
import EducationScreen from "../screens/EducationScreen";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#2F6BFF",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: { backgroundColor: "#fff" },
        tabBarIcon: ({ color, size }) => {
          let icon = "home";
          if (route.name === "Dashboard") icon = "camera";
          if (route.name === "Education") icon = "notifications";
          return <Ionicons name={icon as "home"} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Asosiy" }} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: "Nazorat" }} />
      <Tab.Screen name="Education" component={EducationScreen} options={{ title: "Ta'lim" }} />
    </Tab.Navigator>
  );
}