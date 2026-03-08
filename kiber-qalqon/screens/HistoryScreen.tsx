import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen() {
  const [text, setText] = useState("");

  const checkContent = () => {
    console.log("Tekshirildi:", text);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KiberQalqon</Text>

      <TextInput
        style={styles.input}
        placeholder="Matn yoki link kiriting..."
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.button} onPress={checkContent}>
        <Text style={styles.buttonText}>Tekshir</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4F6FB",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#2F6BFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});