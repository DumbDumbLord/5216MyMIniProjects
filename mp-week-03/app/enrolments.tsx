import { Link } from "expo-router";
import { StyleSheet, Text, View, FlatList } from "react-native";

type Subject = { code: string; name: string };

const subjects: Subject[] = [
  { code: "COMP5216", name: "Mobile Computing" },
  { code: "COMP5348", name: "Enterprise Scale Software Architechture" },
  { code: "COMP5703", name: "Group Capstone Project" }
];

export default function Enrolments() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Enrolments</Text>

      <FlatList
        data={subjects}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.code}>{item.code}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
      />

      <Link href="/" style={styles.link}>Back to Home</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 64, paddingHorizontal: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 12, textAlign: "center" },
  list: { gap: 12, paddingBottom: 24 },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 16
  },
  code: { fontWeight: "bold", marginBottom: 4 },
  name: { opacity: 0.8 },
  link: {
    marginTop: 16,
    textAlign: "center",
    textDecorationLine: "underline",
    fontWeight: "bold"
  }
});
