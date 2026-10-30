import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { ThemeProvider } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import * as SplashScreen from "expo-splash-screen";

import AuthContext from "../context/AuthContext";
import { WishlistProvider } from "../context/WishlistContext";
import OfflineNotice from "../components/OfflineNotice";
import navigationTheme from "../constants/theme";
import authStorage from "../utils/authStorage";
import logger from "../utils/logger";

logger.start();
SplashScreen.preventAutoHideAsync();

function RootNavigator({ user }) {
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (segments.length === 0) return;
    const inAuthGroup = segments[0] === "(auth)";
    if (!user && !inAuthGroup) {
      router.replace("/(auth)/welcome");
    } else if (user && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [user, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="listing/[id]"
        options={{
          headerShown: true,
          title: "Listing Details",
          presentation: "modal",
        }}
      />
      <Stack.Screen name="chat/[listingId]" />
      <Stack.Screen
        name="seller/[id]"
        options={{
          headerShown: true,
          title: "Seller Profile",
          presentation: "modal",
        }}
      />
      <Stack.Screen name="account" options={{ presentation: "modal" }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [user, setUser] = useState();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      const storedUser = await authStorage.getUser();
      if (storedUser) setUser(storedUser);
      setIsReady(true);
    }
    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (isReady) {
      await SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <AuthContext.Provider value={{ user, setUser }}>
        <WishlistProvider>
          <OfflineNotice />
          <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider value={navigationTheme}>
              <RootNavigator user={user} />
            </ThemeProvider>
          </GestureHandlerRootView>
        </WishlistProvider>
      </AuthContext.Provider>
    </View>
  );
}
