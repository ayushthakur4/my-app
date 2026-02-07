import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.content}>This is an app.</Text>
      <Text>Hii</Text>

     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  content: {
    color: "black",
    fontSize: 40,
    fontWeight: "bold",
  },
  link: {
    color: "blue",
    fontSize: 18,
    textDecorationLine: "underline",
  },
});
