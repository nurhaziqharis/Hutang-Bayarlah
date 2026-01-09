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
        console.log("User logged in:", loggedIn);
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
        <Text style={{ marginTop: 10 }}>Checking session...</Text>
      </View>
    );
  }


  if (isLoggedIn === false) {
    return <Redirect href="/login" />;
  }


  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff"
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Hutang Bayarlah</Text>
      <Text>Welcome back! Here is your debt list.</Text>
    </View>
  );
}