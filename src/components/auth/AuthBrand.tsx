import { StyleSheet, Text, View } from "react-native";

export function AuthBrand() {
  return (
    <View style={styles.container}>
      <View accessible={false} style={styles.camera}>
        <View style={styles.cameraBump} />
        <View style={styles.lensOuter}>
          <View style={styles.lensInner} />
        </View>
        <View style={styles.flash} />
      </View>
      <Text style={styles.wordmark}>Codexgram</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  camera: {
    alignItems: "center",
    backgroundColor: "#1677ff",
    borderRadius: 9,
    height: 39,
    justifyContent: "center",
    marginBottom: 4,
    width: 48,
  },
  cameraBump: {
    backgroundColor: "#1677ff",
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    height: 7,
    left: 9,
    position: "absolute",
    top: -5,
    width: 19,
  },
  lensOuter: {
    alignItems: "center",
    borderColor: "#fff",
    borderRadius: 14,
    borderWidth: 4,
    height: 24,
    justifyContent: "center",
    width: 24,
  },
  lensInner: {
    backgroundColor: "#1677ff",
    borderRadius: 5,
    height: 8,
    width: 8,
  },
  flash: {
    backgroundColor: "#fff",
    borderRadius: 3,
    height: 5,
    position: "absolute",
    right: 6,
    top: 7,
    width: 5,
  },
  wordmark: {
    color: "#071833",
    fontSize: 31,
    fontWeight: "600",
    letterSpacing: -1.2,
    lineHeight: 36,
  },
});
