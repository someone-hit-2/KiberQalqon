import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";

export default function SignInScreen() {
  const { signIn } = useAuth();
  const { theme } = useTheme();
  const c = Colors[theme];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      setError("Email va parolni kiriting");
      return;
    }
    setError("");
    setLoading(true);
    const res = await signIn(email.trim(), password);
    setLoading(false);
    if (res.ok) router.replace("/(tabs)");
    else setError(res.error || "Xatolik yuz berdi");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <View style={[styles.logoBox, { backgroundColor: c.header }]}>
          <Ionicons name="shield-checkmark" size={48} color="#fff" />
        </View>
        <Text style={[styles.title, { color: c.text }]}>KiberQalqon</Text>
        <Text style={[styles.subtitle, { color: c.textSecondary }]}>Tizimga kirish</Text>

        <TextInput
          style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.border, color: c.text }]}
          placeholder="Email"
          placeholderTextColor={c.textSecondary}
          value={email}
          onChangeText={(t) => { setEmail(t); setError(""); }}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.border, color: c.text }]}
          placeholder="Parol"
          placeholderTextColor={c.textSecondary}
          value={password}
          onChangeText={(t) => { setPassword(t); setError(""); }}
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: c.header }]}
          onPress={handleSignIn}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Kirish</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace("/(auth)/sign-up")}>
          <Text style={[styles.link, { color: c.tint }]}>Ro'yxatdan o'tish</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  content: { alignItems: "center" },
  logoBox: { width: 88, height: 88, borderRadius: 44, alignItems: "center", justifyContent: "center", marginBottom: 16 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 4 },
  subtitle: { fontSize: 16, marginBottom: 24 },
  input: { width: "100%", padding: 14, borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  error: { color: "#E53935", marginBottom: 8, fontSize: 14 },
  button: { width: "100%", padding: 16, borderRadius: 10, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { marginTop: 20, fontSize: 15 },
});
