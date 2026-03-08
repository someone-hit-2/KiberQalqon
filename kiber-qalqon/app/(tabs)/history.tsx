import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useHistory } from "@/contexts/HistoryContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";

const ICONS: Record<string, "checkmark-circle" | "warning" | "close-circle"> = {
  safe: "checkmark-circle",
  suspicious: "warning",
  danger: "close-circle",
};
const STATUS_COLORS = { safe: "#4CAF50", suspicious: "#FF9800", danger: "#E53935" };
const STATUS_LABELS = { safe: "Xavfsiz", suspicious: "Shubhali", danger: "Xavfli" };

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("uz-UZ", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryScreen() {
  const { items, clearHistory, stats } = useHistory();
  const { theme } = useTheme();
  const c = Colors[theme];

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { backgroundColor: c.header }]}>
        <Text style={styles.headerTitle}>Tarix</Text>
        <TouchableOpacity onPress={clearHistory} style={styles.clearBtn}>
          <Ionicons name="trash-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={[styles.stats, { backgroundColor: c.card }]}>
        <View style={styles.stat}>
          <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
          <Text style={[styles.statText, { color: c.text }]}>{stats.safe}</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="warning" size={20} color="#FF9800" />
          <Text style={[styles.statText, { color: c.text }]}>{stats.suspicious}</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="close-circle" size={20} color="#E53935" />
          <Text style={[styles.statText, { color: c.text }]}>{stats.danger}</Text>
        </View>
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="time-outline" size={64} color={c.textSecondary} />
          <Text style={[styles.emptyText, { color: c.textSecondary }]}>Tarix bo'sh</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const isUrl = /^https?:\/\//i.test(item.content.trim());
            return (
              <TouchableOpacity
                style={[styles.row, { backgroundColor: c.card, borderColor: c.border }]}
                onPress={() => {
                  if (isUrl) {
                    const url = item.content.trim().startsWith("http") ? item.content.trim() : `https://${item.content.trim()}`;
                    Linking.openURL(url).catch(() => Alert.alert("Xatolik", "Link ochilmadi"));
                  }
                }}
                activeOpacity={isUrl ? 0.7 : 1}
                disabled={!isUrl}
              >
                <Ionicons name={ICONS[item.status]} size={24} color={STATUS_COLORS[item.status]} />
                <View style={styles.rowContent}>
                  <Text style={[styles.rowText, { color: c.text }]} numberOfLines={1}>{item.content}</Text>
                  <Text style={[styles.rowDate, { color: c.textSecondary }]}>
                    {formatDate(item.createdAt)} • {STATUS_LABELS[item.status]}
                    {isUrl && " • Bosib ochish"}
                  </Text>
                </View>
                {isUrl && <Ionicons name="open-outline" size={18} color={c.tint} />}
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingVertical: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  clearBtn: { padding: 4 },
  stats: { flexDirection: "row", padding: 16, marginHorizontal: 20, marginTop: 12, borderRadius: 12, gap: 24 },
  stat: { flexDirection: "row", alignItems: "center", gap: 6 },
  statText: { fontSize: 16, fontWeight: "600" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyText: { fontSize: 16 },
  list: { padding: 20, paddingTop: 12 },
  row: { flexDirection: "row", padding: 14, borderRadius: 12, marginBottom: 8, borderWidth: 1, alignItems: "center", gap: 12 },
  rowContent: { flex: 1 },
  rowText: { fontSize: 15 },
  rowDate: { fontSize: 12, marginTop: 4 },
});
