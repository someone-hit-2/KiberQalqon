import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ResultCard from "@/components/ResultCard";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { useHistory } from "@/contexts/HistoryContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";
import { checkLinkOrText } from "@/lib/openai";

export default function HomeScreen() {
  const { signOut } = useAuth();
  const { addItem } = useHistory();
  const { theme, toggleTheme } = useTheme();
  const c = Colors[theme];
  const [text, setText] = useState("");
  const [result, setResult] = useState<"safe" | "suspicious" | "danger" | null>(null);
  const [conclusion, setConclusion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkContent = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Matn yoki link kiriting");
      setResult(null);
      return;
    }
    setError(null);
    setResult(null);
    setConclusion(null);
    setLoading(true);
    try {
      const { status, conclusion: aiConclusion } = await checkLinkOrText(trimmed);
      setResult(status);
      setConclusion(aiConclusion ?? null);
      addItem(trimmed, status, aiConclusion);
    } catch {
      setError("Tekshiruv xatosi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { backgroundColor: c.header }]}>
        <View style={styles.headerLeft}>
          <Ionicons name="shield-checkmark" size={24} color="#fff" />
          <Text style={styles.headerTitle}>Kiberqalqon</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
              <Ionicons name={theme === "dark" ? "sunny" : "moon"} size={22} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
            onPress={async () => {
              await signOut();
              router.replace("/(auth)/sign-in");
            }}
            style={styles.logoutBtn}
          >
            <Ionicons name="log-out-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { backgroundColor: c.background }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={[styles.title, { color: c.text }]}>Kontent Tekshiruv</Text>
          <Text style={[styles.label, { color: c.textSecondary }]}>Matn yoki linkni kiriting:</Text>

          <TextInput
            style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.border, color: c.text }]}
            placeholder="Matn yoki link kiriting"
            placeholderTextColor={c.textSecondary}
            value={text}
            onChangeText={(t) => {
              setText(t);
              setError(null);
            }}
          />

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={[styles.button, { backgroundColor: c.header }]}
            onPress={checkContent}
            activeOpacity={0.8}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Tekshirish</Text>
            )}
          </TouchableOpacity>

          {result && <ResultCard status={result} conclusion={conclusion ?? undefined} />}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 16 },
  logoutBtn: { padding: 2 },
  themeBtn: { padding: 2 },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32, flexGrow: 1 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  label: { fontSize: 13, marginBottom: 6 },
  input: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    fontSize: 15,
  },
  errorText: { color: "#E53935", fontSize: 14, marginBottom: 8 },
  button: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
