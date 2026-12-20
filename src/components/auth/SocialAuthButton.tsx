import { Pressable, StyleSheet, Text } from "react-native";
import { Image } from "expo-image";

type Provider = "google" | "apple";

type Props = {
  provider: Provider;
};

export function SocialAuthButton({ provider }: Props) {
  const isGoogle = provider === "google";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Continue with ${isGoogle ? "Google" : "Apple"}`}
      onPress={() => undefined}
      style={({ pressed }) => [
        styles.button,
        isGoogle ? styles.googleButton : styles.appleButton,
        pressed && styles.pressed,
      ]}
    >
      {isGoogle ? <GoogleMark /> : <AppleMark />}
      <Text style={[styles.label, isGoogle ? styles.googleLabel : styles.appleLabel]}>
        Continue with {isGoogle ? "Google" : "Apple"}
      </Text>
    </Pressable>
  );
}

function GoogleMark() {
  return (
    <Image
      accessibilityLabel="Google"
      contentFit="contain"
      source={require("../../../assets/images/google-g.png")}
      style={styles.googleMark}
    />
  );
}

function AppleMark() {
  return (
    <Image
      accessibilityLabel="Apple"
      contentFit="contain"
      source={require("../../../assets/images/apple-mark.png")}
      style={styles.appleMark}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 32,
    flexDirection: "row",
    height: 44,
    justifyContent: "center",
    width: "100%",
  },
  googleButton: {
    backgroundColor: "#fff",
  },
  appleButton: {
    backgroundColor: "#050e1b",
  },
  pressed: {
    opacity: 0.86,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
  },
  googleLabel: {
    color: "#071833",
    marginLeft: 15,
  },
  appleLabel: {
    color: "#fff",
    marginLeft: 17,
  },
  googleMark: {
    height: 24,
    width: 24,
  },
  appleMark: {
    height: 26,
    width: 23,
  },
});
