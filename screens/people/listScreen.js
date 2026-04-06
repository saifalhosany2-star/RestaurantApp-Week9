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

const STORAGE_KEY = "people_new2";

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

  const deletePerson = async (key) => {
    try {
      const updatedPeople = people.filter((person) => person.key !== key);
      setPeople(updatedPeople);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPeople));
    } catch (error) {
      console.log(error);
    }
  };

  const confirmDelete = (key, name) => {
    Alert.alert(
      "Delete Person",
      `Are you sure you want to delete ${name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deletePerson(key) },
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      loadPeople();
    }, [])
  );

  const renderPerson = ({ item }) => (
    <TouchableOpacity
      style={styles.personItem}
      onLongPress={() => confirmDelete(item.key, item.name)}
    >
      <Text style={styles.personText}>{item.name}</Text>
    </TouchableOpacity>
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
          keyExtractor={(item, index) => item.key ? item.key.toString() : index.toString()}
          renderItem={renderPerson}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  emptyText: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 30,
    color: "#666",
  },
  personItem: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  personText: {
    fontSize: 18,
  },
});