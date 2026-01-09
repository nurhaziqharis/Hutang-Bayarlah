import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import 'reflect-metadata';
import AuthService from "../services/authservice";

export default function Index() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkLogin() {
      try {
        const loggedIn = await AuthService.checkUserLoggedIn();
        setIsLoggedIn(loggedIn);
      } catch (error) {
        console.error("Auth check failed", error);
        setIsLoggedIn(false);
      }
    }
    checkLogin();
  }, []);


  if (isLoggedIn === null) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={{ marginTop: 10 }}>Verifying session...</Text>
      </View>
    );
  }

  // 2. If no token exists, send them to Login
  if (isLoggedIn === false) {
    return <Redirect href="/login" />;
  }

  // 3. If token EXISTS, send them to the main app (Tabs)
  return <Redirect href="/(tabs)" />;
}