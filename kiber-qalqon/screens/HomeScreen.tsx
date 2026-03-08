import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ResultCard from "../components/ResultCard";

export default function HomeScreen() {
  const [text, setText] = useState("www.example.com");
  const [result, setResult] = useState<"safe" | "suspicious" | "danger" | null>(null);

  const checkContent = () => {
    const types: Array<"safe" | "suspicious" | "danger"> = ["safe", "suspicious", "danger"];
    const random = types[Math.floor(Math.random() * 3)];
    setResult(random);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="shield-checkmark" size={24} color="#fff" />
          <Text style={styles.headerTitle}>Kiberqalqon</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Kontent Tekshiruv</Text>
        <Text style={styles.label}>Matn yoki linkni kiriting:</Text>

        <TextInput
          style={styles.input}
          placeholder="Matn yoki link kiriting"
          placeholderTextColor="#999"
          value={text}
          onChangeText={setText}
        />

        <TouchableOpacity style={styles.button} onPress={checkContent} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Tekshirish</Text>
        </TouchableOpacity>

        {result && <ResultCard status={result} />}
      </View>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111",
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2F6BFF",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
