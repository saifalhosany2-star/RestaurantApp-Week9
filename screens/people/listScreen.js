import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const STORAGE_KEY = "people";

export default function ListScreen({ navigation }) {
  const [people, setPeople] = useState([]);

  const loadPeople = async () => {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedData !== null) {
        setPeople(JSON.parse(storedData));
      } else {
        setPeople([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPeople();
    }, [])
  );

  const deletePerson = (id) => {
    Alert.alert(
      "Delete Person",
      "Are you sure you want to delete this person?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const updatedPeople = people.filter((item) => item.id !== id);
              setPeople(updatedPeople);
              await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedPeople)
              );
            } catch (error) {
              console.log(error);
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>
        {item.firstname} {item.lastname}
      </Text>
      <Text style={styles.detail}>Relationship: {item.relationship}</Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deletePerson(item.id)}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddPerson")}
      >
        <Text style={styles.buttonText}>Add Person</Text>
      </TouchableOpacity>

      {people.length === 0 ? (
        <Text style={styles.emptyText}>No people added yet.</Text>
      ) : (
        <FlatList
          data={people}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 15,
  },
  addButton: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 18,
    color: "#666",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  detail: {
    fontSize: 15,
    color: "#444",
    marginBottom: 8,
  },
  deleteButton: {
    backgroundColor: "red",
    marginTop: 8,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
});