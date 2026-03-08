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

const CARDS = [
  {
    title: "Internet Xavfsizligi Qoidalari",
    desc: "Farzandingiz uchun muhim maslahatlar",
    button: "O'qish",
    icon: "shield-checkmark",
  },
  {
    title: "Tezkor Testlar",
    desc: "Internet xavfsizligi bo'yicha qisqa testlar",
    button: "Boshlash",
    icon: "checkbox-outline",
  },
];

export default function EducationScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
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
          <View key={card.title} style={styles.card}>
            {/* Illustration area */}
            <View style={styles.illustration}>
              <View style={styles.illustrationRow}>
                <View style={styles.illustrationItem}>
                  <Ionicons name="shield-checkmark" size={32} color="#2F6BFF" />
                </View>
                <View style={styles.illustrationItem}>
                  <Ionicons name="lock-closed" size={28} color="#FFB300" />
                </View>
                <View style={styles.illustrationItem}>
                  <Ionicons name="book" size={28} color="#2F6BFF" />
                </View>
              </View>
            </View>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardDesc}>{card.desc}</Text>
            <TouchableOpacity style={styles.cardButton} activeOpacity={0.8}>
              <Text style={styles.cardButtonText}>{card.button}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f5f9",
  },
  header: {
    backgroundColor: "#2F6BFF",
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    padding: 20,
  },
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
  illustrationItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    marginBottom: 16,
  },
  cardButton: {
    backgroundColor: "#2F6BFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  cardButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
