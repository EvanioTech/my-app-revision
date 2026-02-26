import react from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";



export default function Home() {
    const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text>Bem vindo Matias!</Text>
      <TouchableOpacity style={{ backgroundColor: "#fff", padding: 5, borderRadius: 5, marginTop: 20 }} onPress={() => navigation.navigate("Settings")}>
        <Text style={{ color: "#e11d1d" , fontWeight: "bold"}}> Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#51e9ef',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: "50%",
    marginTop: "80%",
    marginBottom: "80%",
    padding: 50,
  },
});