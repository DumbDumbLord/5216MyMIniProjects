import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

const userName: string = "Zeyu Li";
const userId: string = "540239304";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to COMP5216!</Text>
      <Text style={styles.subtitle}>My name: {userName}</Text>
      <Text style={styles.subtitle}>SID: {userId}</Text>
      <Link href="/enrolments" style={styles.link}>Go to Enrolments</Link>
      <Link href="/about" style={styles.link}>About</Link>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "lightblue",
    padding: 16
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16
  },
  link: {
    textDecorationLine: "underline",
    fontWeight: "bold"
  }
});
