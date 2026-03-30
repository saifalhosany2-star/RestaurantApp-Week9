import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DecisionScreen() {
  const [restaurants, setRestaurants] = useState([]);
  const [people, setPeople] = useState([]);
  const [chosenRestaurant, setChosenRestaurant] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const restaurantsData = await AsyncStorage.getItem("restaurants");
      const peopleData = await AsyncStorage.getItem("people");

      const parsedRestaurants = restaurantsData ? JSON.parse(restaurantsData) : [];
      const parsedPeople = peopleData ? JSON.parse(peopleData) : [];

      setRestaurants(parsedRestaurants);
      setPeople(parsedPeople);
    } catch (error) {
      Alert.alert("Error", "Failed to load data");
    }
  };

  const makeDecision = () => {
    if (restaurants.length === 0) {
      Alert.alert("Warning", "No restaurants found");
      return;
    }

    if (people.length === 0) {
      Alert.alert("Warning", "No people found");
      return;
    }

    const randomIndex = Math.floor(Math.random() * restaurants.length);
    setChosenRestaurant(restaurants[randomIndex]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Decision</Text>

      <Text style={styles.info}>Restaurants: {restaurants.length}</Text>
      <Text style={styles.info}>People: {people.length}</Text>

      <TouchableOpacity style={styles.button} onPress={makeDecision}>
        <Text style={styles.buttonText}>Choose Restaurant</Text>
      </TouchableOpacity>

      {chosenRestaurant && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Selected Restaurant:</Text>
          <Text style={styles.resultText}>{chosenRestaurant.name}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  resultBox: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  resultText: {
    fontSize: 22,
    color: "#333",
  },
});