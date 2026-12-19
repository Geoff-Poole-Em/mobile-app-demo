import { Pressable, StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";

/**
 * Welcome screen matching the supplied Codexgram authentication reference.
 * The reference is used as the full-bleed artwork so its photography and
 * editorial typography remain pixel-faithful across simulator sizes. The
 * sign-in controls are separate accessible touch targets layered above it.
 */
export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Image
        source={require("../../design/auth-screen-reference.png")}
        style={styles.artwork}
        contentFit="fill"
        accessible={false}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Continue with Google"
        onPress={() => undefined}
        style={[styles.action, styles.google]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Continue with Apple"
        onPress={() => undefined}
        style={[styles.action, styles.apple]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sign in or sign up"
        onPress={() => undefined}
        style={[styles.action, styles.email]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dceeff",
    overflow: "hidden",
  },
  artwork: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  action: {
    position: "absolute",
    left: "7%",
    width: "86%",
  },
  google: {
    top: "74.8%",
    height: "7.4%",
  },
  apple: {
    top: "82.8%",
    height: "7.2%",
  },
  email: {
    top: "90.5%",
    height: "5.5%",
  },
});
