import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { HistoryProvider } from "@/contexts/HistoryContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HistoryProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: "modal", title: "Modal" }} />
            <Stack.Screen name="rules" options={{ presentation: "modal", title: "Qoidalar" }} />
            <Stack.Screen name="tests" options={{ presentation: "modal", title: "Testlar" }} />
          </Stack>
          <StatusBar style="auto" />
        </HistoryProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
