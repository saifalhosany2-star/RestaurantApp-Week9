import Reast,{useState} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ScrollView,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  View,
  Switch,
  Alert,
} from "react-native";

const STORAGE_KEY = "restaurants";

export default function AddScreen({ navigation }) {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [rating, setRating] = useState("");
  const [price, setPrice] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [delivery, setDelivery] = useState(false);

  const saveRestaurant = async () => {
    if (
      !name.trim() ||
      !cuisine.trim() ||
      !rating.trim() ||
      !price.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !website.trim()
    ) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    try {
      const newRestaurant = {
        id: Date.now().toString(),
        name,
        cuisine,
        rating,
        price,
        phone,
        address,
        website,
        delivery,
      };

      const storedData = await AsyncStorage.getItem(STORAGE_KEY);
      const restaurants = storedData ? JSON.parse(storedData) : [];
      restaurants.push(newRestaurant);

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(restaurants));
      navigation.goBack();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Restaurant Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Cuisine"
        value={cuisine}
        onChangeText={setCuisine}
      />
      <TextInput
        style={styles.input}
        placeholder="Star Rating"
        value={rating}
        onChangeText={setRating}
      />
      <TextInput
        style={styles.input}
        placeholder="Price Rating"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        style={styles.input}
        placeholder="Address"
        value={address}
        onChangeText={setAddress}
      />
      <TextInput
        style={styles.input}
        placeholder="Website"
        value={website}
        onChangeText={setWebsite}
      />

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Delivery Available</Text>
        <Switch value={delivery} onValueChange={setDelivery} />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={saveRestaurant}>
        <Text style={styles.saveButtonText}>Save Restaurant</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f2f2f2",
    flexGrow: 1,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  switchRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
  backgroundColor: "#fff",
  padding: 12,
  borderRadius: 10,
},
switchText: {
  fontSize: 16,
},
saveButton: {
  backgroundColor: "#28a745",
  padding: 15,
  borderRadius: 10,
  alignItems: "center",
},
saveButtonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},
});