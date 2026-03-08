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
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const { theme } = useTheme();
  const c = Colors[theme];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name.trim() || !email.trim() || !password || !confirm) {
      setError("Barcha maydonlarni to'ldiring");
      return;
    }
    if (password !== confirm) {
      setError("Parollar mos emas");
      return;
    }
    if (password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
      return;
    }
    setError("");
    setLoading(true);
    const res = await signUp(email.trim(), password, name.trim());
    setLoading(false);
    if (res.ok) router.replace("/(tabs)");
    else setError(res.error || "Xatolik yuz berdi");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.logoBox, { backgroundColor: c.header }]}>
          <Ionicons name="shield-checkmark" size={40} color="#fff" />
        </View>
        <Text style={[styles.title, { color: c.text }]}>Ro'yxatdan o'tish</Text>

        <TextInput
          style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.border, color: c.text }]}
          placeholder="Ism"
          placeholderTextColor={c.textSecondary}
          value={name}
          onChangeText={(t) => { setName(t); setError(""); }}
        />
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
          placeholder="Parol (min 6 ta)"
          placeholderTextColor={c.textSecondary}
          value={password}
          onChangeText={(t) => { setPassword(t); setError(""); }}
          secureTextEntry
        />
        <TextInput
          style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.border, color: c.text }]}
          placeholder="Parolni tasdiqlang"
          placeholderTextColor={c.textSecondary}
          value={confirm}
          onChangeText={(t) => { setConfirm(t); setError(""); }}
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: c.header }]}
          onPress={handleSignUp}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Ro'yxatdan o'tish</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace("/(auth)/sign-in")}>
          <Text style={[styles.link, { color: c.tint }]}>Tizimga kirish</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: "center", padding: 24, paddingVertical: 40 },
  logoBox: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", alignSelf: "center", marginBottom: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { width: "100%", padding: 14, borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  error: { color: "#E53935", marginBottom: 8, fontSize: 14 },
  button: { width: "100%", padding: 16, borderRadius: 10, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { marginTop: 20, fontSize: 15, textAlign: "center" },
});
