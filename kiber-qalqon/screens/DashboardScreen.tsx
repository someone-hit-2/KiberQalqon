import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const STATS = [
  { label: "Xavfsiz Kontent", count: 23, color: "#4CAF50", icon: "checkmark-circle" as const },
  { label: "Shubhali Kontent", count: 5, color: "#FF9800", icon: "warning" as const },
  { label: "Xavfli Kontent", count: 8, color: "#E53935", icon: "close-circle" as const },
];

const ACTIVITIES: Array<{ icon: "logo-tiktok" | "globe-outline" | "chatbubble-outline"; title: string; color: string }> = [
  { icon: "logo-tiktok", title: "TikTok: Xavfli Video", color: "#E53935" },
  { icon: "globe-outline", title: "www.example.com: Shubhali Sayt", color: "#FF9800" },
  { icon: "chatbubble-outline", title: "Muloqot Chat: Xavfsiz Kabar", color: "#4CAF50" },
];

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nazorat Paneli</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.greeting}>Salom, Azizbek!</Text>

        {/* Child info card */}
        <View style={styles.childCard}>
          <View style={styles.childInfo}>
            <Ionicons name="shield-checkmark" size={24} color="#2F6BFF" />
            <View>
              <Text style={styles.childName}>Ali</Text>
              <Text style={styles.childAge}>12 yosh</Text>
            </View>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color="#999" />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          {STATS.map((item) => (
            <View key={item.label} style={styles.statRow}>
              <Text style={styles.statLabel}>{item.label}</Text>
              <View style={styles.statRight}>
                <View style={[styles.statIcon, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon} size={20} color="#fff" />
                </View>
                <Text style={styles.statCount}>{item.count}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>So'nggi Faoliyat:</Text>
        {ACTIVITIES.map((item) => (
          <TouchableOpacity key={item.title} style={styles.activityRow} activeOpacity={0.7}>
            <Ionicons name={item.icon} size={24} color={item.color} />
            <Text style={styles.activityTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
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
  greeting: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#111",
  },
  childCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  childInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  childName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },
  childAge: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
  },
  statsContainer: {
    marginBottom: 24,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 16,
    color: "#333",
  },
  statRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  statCount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    minWidth: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#111",
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  activityTitle: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },
});
