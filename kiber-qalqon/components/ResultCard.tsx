import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Status = "safe" | "suspicious" | "danger";

const CONFIG: Record<Status, { color: string; title: string }> = {
  safe: { color: "#4CAF50", title: "Xavfsiz Kontent" },
  suspicious: { color: "#FF9800", title: "Shubhali Kontent" },
  danger: { color: "#E53935", title: "Xavfli Kontent" },
};

export default function ResultCard({
  status,
  conclusion,
}: {
  status: Status;
  conclusion?: string;
}) {
  const { color, title } = CONFIG[status];
  const isDanger = status === "danger";

  return (
    <View style={[styles.card, { borderColor: color, backgroundColor: `${color}12` }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.iconCircle, { backgroundColor: color }]}>
          {status === "safe" ? (
            <Ionicons name="checkmark" size={22} color="#fff" />
          ) : status === "suspicious" ? (
            <Ionicons name="warning" size={22} color="#fff" />
          ) : (
            <Ionicons name="alert-circle" size={22} color="#fff" />
          )}
        </View>
        <Text style={[styles.resultTitle, { color }]}>Natija: {title}</Text>
      </View>
      <View style={styles.conclusionBlock}>
        <Text style={styles.conclusionLabel}>AI xulosa:</Text>
        <Text style={styles.conclusion}>
          {conclusion ||
            (status === "safe" && "Bu kontent bolalar uchun xavfsiz hisoblanadi.") ||
            (status === "suspicious" && "Bu kontent e'tibor bilan ko'rib chiqilishi kerak.") ||
            "Bu kontent xavfli bo'lishi mumkin."}
        </Text>
      </View>
      {isDanger && (
        <TouchableOpacity style={[styles.warnButton, { backgroundColor: color }]}>
          <Text style={styles.warnButtonText}>Ogohlantirish!</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  resultTitle: { fontSize: 16, fontWeight: "bold", flex: 1 },
  conclusionBlock: { marginBottom: 10 },
  conclusionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  conclusion: {
    fontSize: 13,
    color: "#444",
    lineHeight: 20,
  },
  warnButton: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  warnButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
