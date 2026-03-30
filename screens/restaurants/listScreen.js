import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const STORAGE_KEY = "restaurants";

export default function ListScreen({ navigation }) {
  const [restaurants, setRestaurants] = useState([]);

  const loadRestaurants = async () => {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedData !== null) {
        setRestaurants(JSON.parse(storedData));
      } else {
        setRestaurants([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRestaurants();
    }, [])
  );

  const deleteRestaurant = (id) => {
    Alert.alert(
      "Delete Restaurant",
      "Are you sure you want to delete this restaurant?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const updatedRestaurants = restaurants.filter(
                (item) => item.id !== id
              );
              setRestaurants(updatedRestaurants);
              await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedRestaurants)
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
    <View style={styles.itemContainer}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.detail}>Cuisine: {item.cuisine}</Text>
      <Text style={styles.detail}>Rating: {item.rating}</Text>
      <Text style={styles.detail}>Price: {item.price}</Text>
      <Text style={styles.detail}>Phone: {item.phone}</Text>
      <Text style={styles.detail}>Address: {item.address}</Text>
      <Text style={styles.detail}>Website: {item.website}</Text>
      <Text style={styles.detail}>
        Delivery: {item.delivery ? "Yes" : "No"}
      </Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteRestaurant(item.id)}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddRestaurant")}
      >
        <Text style={styles.buttonText}>Add Restaurant</Text>
      </TouchableOpacity>

      {restaurants.length === 0 ? (
        <Text style={styles.emptyText}>No restaurants added yet.</Text>
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  itemContainer: {
    backgroundColor: "#f2f2f2",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  detail: {
    fontSize: 15,
    marginBottom: 4,
  },
  deleteButton: {
    backgroundColor: "#e53935",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#555",
  },
  listContent: {
    paddingBottom: 20,
  },
});