import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function PreFiltersScreen({ navigation, route }) {
  const [cuisine, setCuisine] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [delivery, setDelivery] = useState("");

  const participants =
    route?.params?.participants || route?.params?.people || [];

  const handleNext = async () => {
    try {
      const restaurantsData = await AsyncStorage.getItem("restaurants");
      const parsedRestaurants = restaurantsData ? JSON.parse(restaurantsData) : [];

      if (!parsedRestaurants || parsedRestaurants.length === 0) {
        Alert.alert("Error", "Please add restaurants first.");
        return;
      }

      const filteredRestaurants = parsedRestaurants.filter((restaurant) => {
        const matchesCuisine =
          !cuisine ||
          (restaurant.cuisine || "").toLowerCase() === cuisine.toLowerCase();

        const matchesPrice =
          !price || Number(restaurant.price) <= Number(price);

        const matchesRating =
          !rating || Number(restaurant.rating) >= Number(rating);

        const restaurantDelivery =
          restaurant.delivery === true ||
          restaurant.delivery === "true" ||
          restaurant.delivery === "Yes" ||
          restaurant.delivery === "yes";

        const matchesDelivery =
          !delivery || restaurantDelivery === (delivery === "Yes");

        return (
          matchesCuisine &&
          matchesPrice &&
          matchesRating &&
          matchesDelivery
        );
      });

      if (filteredRestaurants.length === 0) {
        Alert.alert("No Match", "No restaurants match the selected criteria.");
        return;
      }

      navigation.navigate("ChoiceScreen", {
        participants,
        restaurants: filteredRestaurants,
      });
    } catch (error) {
      Alert.alert("Error", "Something went wrong.");
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.inner}>
        <Text style={styles.headline}>Pre-Filters</Text>

        <Text style={styles.label}>Cuisine</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={cuisine} onValueChange={setCuisine}>
            <Picker.Item label="Any" value="" />
            <Picker.Item label="Italian" value="Italian" />
            <Picker.Item label="Chinese" value="Chinese" />
            <Picker.Item label="Indian" value="Indian" />
            <Picker.Item label="Mexican" value="Mexican" />
            <Picker.Item label="Fast food" value="Fast food" />
            <Picker.Item label="Other" value="Other" />
          </Picker>
        </View>

        <Text style={styles.label}>Max Price</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={price} onValueChange={setPrice}>
            <Picker.Item label="Any" value="" />
            <Picker.Item label="$" value="1" />
            <Picker.Item label="$$" value="2" />
            <Picker.Item label="$$$" value="3" />
            <Picker.Item label="$$$$" value="4" />
          </Picker>
        </View>

        <Text style={styles.label}>Min Rating</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={rating} onValueChange={setRating}>
            <Picker.Item label="Any" value="" />
            <Picker.Item label="1 Star" value="1" />
            <Picker.Item label="2 Stars" value="2" />
            <Picker.Item label="3 Stars" value="3" />
            <Picker.Item label="4 Stars" value="4" />
            <Picker.Item label="5 Stars" value="5" />
          </Picker>
        </View>

        <Text style={styles.label}>Delivery</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={delivery} onValueChange={setDelivery}>
            <Picker.Item label="Any" value="" />
            <Picker.Item label="Yes" value="Yes" />
            <Picker.Item label="No" value="No" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F0F0",
  },
  contentContainer: {
    paddingBottom: 60,
  },
  inner: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  headline: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    marginLeft: 4,
  },
  pickerBox: {
    borderWidth: 2,
    borderColor: "#c0c0c0",
    borderRadius: 10,
    backgroundColor: "#fff",
    marginBottom: 20,
    overflow: "hidden",
  },
  button: {
    backgroundColor: "#1E88E5",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});