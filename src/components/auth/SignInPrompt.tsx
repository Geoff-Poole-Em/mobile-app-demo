import { Pressable, StyleSheet, Text } from "react-native";

export function SignInPrompt() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Sign in or sign up"
      onPress={() => undefined}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Text style={styles.label}>Sign in / Sign up</Text>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    marginTop: -7,
    paddingVertical: 4,
  },
  label: {
    color: "#064aa8",
    fontSize: 14,
    fontWeight: "500",
  },
  arrow: {
    color: "#064aa8",
    fontSize: 22,
    fontWeight: "300",
    lineHeight: 28,
    marginTop: -4,
  },
  pressed: {
    opacity: 0.7,
  },
});
