import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { useHistory } from "@/contexts/HistoryContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";

export default function DashboardScreen() {
  const { user, signOut, updateAvatar } = useAuth();
  const { items, stats } = useHistory();
  const { theme } = useTheme();
  const c = Colors[theme];

  const STATS_DATA = [
    { label: "Xavfsiz Kontent", count: stats.safe, color: "#4CAF50", icon: "checkmark-circle" as const },
    { label: "Shubhali Kontent", count: stats.suspicious, color: "#FF9800", icon: "warning" as const },
    { label: "Xavfli Kontent", count: stats.danger, color: "#E53935", icon: "close-circle" as const },
  ];

  const recentItems = items.slice(0, 5);
  const iconMap = { safe: "chatbubble-outline" as const, suspicious: "globe-outline" as const, danger: "logo-tiktok" as const };
  const statusLabels = { safe: "Xavfsiz", suspicious: "Shubhali", danger: "Xavfli" };
  const statusColors = { safe: "#4CAF50", suspicious: "#FF9800", danger: "#E53935" };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Ruxsat", "Galeriyaga ruxsat kerak");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      await updateAvatar(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { backgroundColor: c.header }]}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>Nazorat Paneli</Text>
        <TouchableOpacity
          onPress={async () => {
            await signOut();
            router.replace("/(auth)/sign-in");
          }}
        >
          <Ionicons name="log-out-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.greeting, { color: c.text }]}>Salom, {user?.name || "Foydalanuvchi"}!</Text>

        <View style={[styles.childCard, { backgroundColor: c.card }]}>
          <View style={styles.childInfo}>
            <Ionicons name="shield-checkmark" size={24} color="#2F6BFF" />
            <View>
              <Text style={[styles.childName, { color: c.text }]}>{user?.name || "Profil"}</Text>
              <Text style={[styles.childAge, { color: c.textSecondary }]}>{user?.email}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.avatar, { backgroundColor: c.border }]}
            onPress={pickImage}
            activeOpacity={0.8}
          >
            {user?.avatarUri ? (
              <Image source={{ uri: user.avatarUri }} style={styles.avatarImg} />
            ) : (
              <Ionicons name="person" size={40} color={c.textSecondary} />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          {STATS_DATA.map((item) => (
            <View key={item.label} style={[styles.statRow, { backgroundColor: c.card }]}>
              <Text style={[styles.statLabel, { color: c.text }]}>{item.label}</Text>
              <View style={styles.statRight}>
                <View style={[styles.statIcon, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon} size={20} color="#fff" />
                </View>
                <Text style={[styles.statCount, { color: c.text }]}>{item.count}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: c.text }]}>So'nggi Faoliyat:</Text>
        {recentItems.length === 0 ? (
          <Text style={[styles.emptyText, { color: c.textSecondary }]}>Hali tekshiruvlar yo'q</Text>
        ) : (
          recentItems.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.activityRow, { backgroundColor: c.card }]} activeOpacity={0.7}>
              <Ionicons name={iconMap[item.status]} size={24} color={statusColors[item.status]} />
              <Text style={[styles.activityTitle, { color: c.text }]} numberOfLines={1}>
                {item.content} • {statusLabels[item.status]}
              </Text>
              <Ionicons name="chevron-forward" size={20} color={c.textSecondary} />
            </TouchableOpacity>
          ))
        )}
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
  greeting: { fontSize: 22, fontWeight: "bold", marginBottom: 16, color: "#111" },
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
  childInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  childName: { fontSize: 18, fontWeight: "bold", color: "#111" },
  childAge: { fontSize: 14, color: "#666", marginTop: 2 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImg: { width: 56, height: 56, borderRadius: 28 },
  statsContainer: { marginBottom: 24 },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  statLabel: { fontSize: 16, color: "#333" },
  statRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  statCount: { fontSize: 18, fontWeight: "bold", color: "#111", minWidth: 30 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 12, color: "#111" },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  activityTitle: { flex: 1, fontSize: 15 },
  emptyText: { fontSize: 14, marginBottom: 12 },
});
