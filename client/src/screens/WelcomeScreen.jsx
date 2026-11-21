import React from "react";
import { StyleSheet, View, Image, StatusBar } from "react-native";
import { useRouter } from "expo-router";

import colors from "../constants/colors";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import Screen from "../components/Screen";

function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.content}>
        <View style={styles.brandContainer}>
          <Image
            style={styles.logo}
            source={require("../../assets/test_logo.png")}
            resizeMode="contain"
          />
          <AppText style={styles.title}>
            Re<AppText style={styles.titleHighlight}>Vendo</AppText>
          </AppText>
          <AppText style={styles.tagline}>
            Buy &amp; Sell Pre-Loved Goods
          </AppText>
        </View>

        <View style={styles.buttonsContainer}>
          <AppButton
            title="Login"
            onPress={() => router.push("/(auth)/login")}
            style={styles.button}
          />
          <AppButton
            title="Register"
            outline
            backgroundColor="primary"
            onPress={() => router.push("/(auth)/register")}
            style={styles.button}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  brandContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 110,
    height: 110,
    marginBottom: 16,
  },
  title: {
    fontSize: 38,
    fontWeight: "900",
    color: "#111",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  titleHighlight: {
    color: colors.primary,
    fontWeight: "900",
  },
  tagline: {
    fontSize: 16,
    color: colors.medium,
    fontWeight: "500",
    textAlign: "center",
  },
  buttonsContainer: {
    width: "100%",
    paddingBottom: 12,
  },
  button: {
    borderRadius: 25,
    marginVertical: 6,
  },
});

export default WelcomeScreen;
