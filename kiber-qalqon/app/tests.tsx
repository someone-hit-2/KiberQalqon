import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Stack, router } from "expo-router";
import { useTheme } from "@/contexts/ThemeContext";
import { Colors } from "@/constants/theme";
import { TEST_QUESTIONS } from "@/data/tests";

export default function TestsScreen() {
  const { theme } = useTheme();
  const c = Colors[theme];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const q = TEST_QUESTIONS[current];
  const total = TEST_QUESTIONS.length;

  const select = (idx: number) => {
    const next = [...answers, idx];
    setAnswers(next);
    if (current + 1 >= total) setDone(true);
    else setCurrent(current + 1);
  };

  const correct = answers.filter((a, i) => a === TEST_QUESTIONS[i].correctIndex).length;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  if (done) {
    return (
      <>
        <Stack.Screen options={{ title: "Natija" }} />
        <View style={[styles.container, { backgroundColor: c.background }]}>
          <View style={[styles.resultCard, { backgroundColor: c.card }]}>
            <Text style={[styles.resultTitle, { color: c.text }]}>Test yakunlandi!</Text>
            <Text style={[styles.score, { color: c.tint }]}>{correct} / {total}</Text>
            <Text style={[styles.percent, { color: c.textSecondary }]}>{percent}% to'g'ri</Text>
            <TouchableOpacity style={[styles.btn, { backgroundColor: c.header }]} onPress={() => router.back()}>
              <Text style={styles.btnText}>Orqaga</Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `Savol ${current + 1} / ${total}` }} />
      <ScrollView style={[styles.container, { backgroundColor: c.background }]} contentContainerStyle={styles.content}>
        <Text style={[styles.question, { color: c.text }]}>{q.question}</Text>
        {q.options.map((opt, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.option, { backgroundColor: c.card, borderColor: c.border }]}
            onPress={() => select(idx)}
          >
            <Text style={[styles.optionText, { color: c.text }]}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  question: { fontSize: 18, fontWeight: "600", marginBottom: 20 },
  option: { padding: 16, borderRadius: 10, marginBottom: 10, borderWidth: 1 },
  optionText: { fontSize: 15 },
  resultCard: { margin: 20, padding: 24, borderRadius: 16, alignItems: "center" },
  resultTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  score: { fontSize: 36, fontWeight: "bold", marginBottom: 4 },
  percent: { fontSize: 16, marginBottom: 24 },
  btn: { paddingHorizontal: 32, paddingVertical: 14, borderRadius: 10 },
  btnText: { color: "#fff", fontWeight: "bold" },
});
