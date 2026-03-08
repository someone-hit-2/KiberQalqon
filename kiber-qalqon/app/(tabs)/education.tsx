import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";

const CARDS = [
  { title: "Internet Xavfsizligi Qoidalari", desc: "Farzandingiz uchun muhim maslahatlar", route: "/rules", button: "O'qish" },
  { title: "Tezkor Testlar", desc: "Internet xavfsizligi bo'yicha qisqa testlar", route: "/tests", button: "Boshlash" },
];

export default function EducationScreen() {
  const { theme } = useTheme();
  const c = Colors[theme];
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { backgroundColor: c.header }]}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ta'lim Burchagi</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {CARDS.map((card) => (
          <View key={card.title} style={[styles.card, { backgroundColor: c.card }]}>
            <View style={[styles.illustration, { backgroundColor: theme === "dark" ? c.border + "40" : "#f0f4ff" }]}>
              <View style={styles.illustrationRow}>
                <Ionicons name="shield-checkmark" size={32} color="#2F6BFF" />
                <Ionicons name="lock-closed" size={28} color="#FFB300" />
                <Ionicons name="book" size={28} color="#2F6BFF" />
              </View>
            </View>
            <Text style={[styles.cardTitle, { color: c.text }]}>{card.title}</Text>
            <Text style={[styles.cardDesc, { color: c.textSecondary }]}>{card.desc}</Text>
            <TouchableOpacity style={[styles.cardButton, { backgroundColor: c.header }]} activeOpacity={0.8} onPress={() => router.push(card.route as any)}>
              <Text style={styles.cardButtonText}>{card.button}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#2F6BFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  content: { flex: 1, padding: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  illustration: {
    backgroundColor: "#f0f4ff",
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
  },
  illustrationRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#111", marginBottom: 8 },
  cardDesc: { fontSize: 14, color: "#666", lineHeight: 22, marginBottom: 16 },
  cardButton: {
    backgroundColor: "#2F6BFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  cardButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
