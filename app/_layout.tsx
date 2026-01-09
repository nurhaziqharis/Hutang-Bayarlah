// Change this line:
import { AuthProvider } from "@/services/authcontextservice";

import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ title: "Login", headerShown: false }} />
        <Stack.Screen name="register" options={{ title: "Register", headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ title: "Homepage", headerShown: false }} />
      </Stack>
    </AuthProvider>
  );
}