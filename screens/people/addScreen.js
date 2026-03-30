import React, { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "people";

export default function AddScreen({ navigation }) {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [relationship, setRelationship] = useState("");
const savePerson = async () => {
  if (
    !firstname.trim() ||
    !lastname.trim() ||
    !relationship.trim()
  ) {
    Alert.alert("Error", "Please fill in all fields.");
    return;
  }

  try {
    const newPerson = {
      id: Date.now().toString(),
      firstname,
      lastname,
      relationship,
    };

    const storedData = await AsyncStorage.getItem(STORAGE_KEY);
    const people = storedData ? JSON.parse(storedData) : [];
    people.push(newPerson);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(people));
    navigation.goBack();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={firstname}
        onChangeText={setFirstname}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={lastname}
        onChangeText={setLastname}
      />
      <TextInput
        style={styles.input}
        placeholder="Relationship (Me, Family, Friend, Coworker, Other)"
        value={relationship}
        onChangeText={setRelationship}
      />

      <TouchableOpacity style={styles.saveButton} onPress={savePerson}>
        <Text style={styles.saveButtonText}>Save Person</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});