import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { AuthBrand } from "../components/auth/AuthBrand";
import { SignInPrompt } from "../components/auth/SignInPrompt";
import { SocialAuthButton } from "../components/auth/SocialAuthButton";

// Switch to "woman" to use the original auth portrait again.
const AUTH_CHARACTER: "man" | "woman" = "woman";
const authBackgrounds = {
  man: require("../../assets/images/auth-background-man.png"),
  woman: require("../../assets/images/auth-background.png"),
};

export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Image
        accessibilityLabel="Coastal background with a woman enjoying the view"
        contentFit="fill"
        source={authBackgrounds[AUTH_CHARACTER]}
        style={styles.background}
      />

      <View style={styles.brand}>
        <AuthBrand />
      </View>

      <View style={styles.intro}>
        <Text style={styles.headline}>Share what{"\n"}moves you.</Text>
        <Text style={styles.description}>
          Discover people and places{"\n"}through their posts.
        </Text>
      </View>

      <View style={styles.actions}>
        <SocialAuthButton provider="google" />
        <SocialAuthButton provider="apple" />
        <SignInPrompt />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#dceeff",
    flex: 1,
    overflow: "hidden",
  },
  background: {
    ...StyleSheet.absoluteFill,
    height: "100%",
    width: "100%",
  },
  brand: {
    alignItems: "center",
    left: 0,
    position: "absolute",
    right: 0,
    top: "5.5%",
  },
  intro: {
    alignItems: "center",
    left: "4%",
    position: "absolute",
    right: "4%",
    top: "20.2%",
  },
  headline: {
    color: "#071833",
    fontSize: 41,
    fontWeight: "800",
    letterSpacing: -1.7,
    lineHeight: 40,
    textAlign: "center",
  },
  description: {
    color: "#1c2c46",
    fontSize: 19,
    fontWeight: "400",
    lineHeight: 25,
    marginTop: 6,
    textAlign: "center",
  },
  actions: {
    alignItems: "center",
    gap: 9,
    left: "7%",
    position: "absolute",
    right: "7%",
    top: "75.1%",
  },
});
