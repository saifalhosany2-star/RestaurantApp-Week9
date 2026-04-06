import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function PostChoiceScreen({ navigation, route }) {
  const chosenRestaurant = route?.params?.chosenRestaurant;

  if (!chosenRestaurant) {
    return (
      <View style={styles.container}>
        <Text style={styles.headline}>No restaurant selected.</Text>
      </View>
    );
  }

  const deliveryText =
    chosenRestaurant.delivery === true ||
    chosenRestaurant.delivery === "true" ||
    chosenRestaurant.delivery === "Yes" ||
    chosenRestaurant.delivery === "yes"
      ? "Yes"
      : "No";

  return (
    <View style={styles.container}>
      <Text style={styles.headline}>Enjoy your meal!</Text>

      <View style={styles.detailsBox}>
        <Text style={styles.name}>{chosenRestaurant.name}</Text>

        <Text style={styles.detailLine}>
          <Text style={styles.label}>Cuisine: </Text>
          {chosenRestaurant.cuisine}
        </Text>

        <Text style={styles.detailLine}>
  <Text style={styles.label}>Price: </Text>
  <Text style={styles.numberBadge}>{chosenRestaurant.price}</Text>
  <Text style={styles.priceText}>
    {"  "}
    {"$".repeat(Number(chosenRestaurant.price || 0))}
  </Text>
</Text>

  <Text style={styles.detailLine}>
  <Text style={styles.label}>Rating: </Text>
  <Text style={styles.numberBadge}>{chosenRestaurant.rating}</Text>
  <Text style={styles.starsText}>
    {"  "}
    {"★".repeat(Number(chosenRestaurant.rating || 0))}
  </Text>
</Text>

        <Text style={styles.detailLine}>
          <Text style={styles.label}>Phone: </Text>
          {chosenRestaurant.phone}
        </Text>

        <Text style={styles.detailLine}>
          <Text style={styles.label}>Address: </Text>
          {chosenRestaurant.address}
        </Text>

        <Text style={styles.detailLine}>
          <Text style={styles.label}>Website: </Text>
          {chosenRestaurant.website}
        </Text>

        <Text style={styles.detailLine}>
          <Text style={styles.label}>Delivery: </Text>
          {deliveryText}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("DecisionMain")}
      >
        <Text style={styles.buttonText}>ALL DONE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  headline: {
    fontSize: 32,
    marginBottom: 30,
    fontWeight: "bold",
  },
  detailsBox: {
    width: "94%",
    borderWidth: 2,
    borderColor: "#999",
    borderRadius: 12,
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 30,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  numberBadge: {
  fontWeight: "bold",
  fontSize: 18,
  color: "#1E88E5",
},

starsText: {
  fontSize: 20,
  color: "#F4B400",
  fontWeight: "bold",
},

priceText: {
  fontSize: 20,
  color: "#43A047",
  fontWeight: "bold",
},
  detailLine: {
    fontSize: 18,
    marginBottom: 12,
  },
  label: {
    fontWeight: "bold",
  },
  button: {
    width: "94%",
    backgroundColor: "#1E88E5",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});