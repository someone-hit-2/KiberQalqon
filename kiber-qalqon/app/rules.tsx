import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Stack } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";
import { INTERNET_RULES } from "@/data/rules";

export default function RulesScreen() {
  const { theme } = useTheme();
  const c = Colors[theme];

  return (
    <>
      <Stack.Screen options={{ title: "Internet Xavfsizligi Qoidalari" }} />
      <ScrollView style={[styles.container, { backgroundColor: c.background }]} contentContainerStyle={styles.content}>
        {INTERNET_RULES.map((r) => (
          <View key={r.id} style={[styles.card, { backgroundColor: c.card }]}>
            <Text style={[styles.title, { color: c.text }]}>{r.title}</Text>
            <Text style={[styles.body, { color: c.textSecondary }]}>{r.content}</Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  card: { padding: 16, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  body: { fontSize: 14, lineHeight: 22 },
});
