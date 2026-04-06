import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";

export default function DecisionTimeScreen() {
  const navigation = useNavigation();

  const startDecision = async () => {
    try {
      const people = await AsyncStorage.getItem("people");
      const restaurants = await AsyncStorage.getItem("restaurants");

      if (!people || JSON.parse(people).length === 0) {
        Alert.alert("Error", "Please add people first.");
        return;
      }

      if (!restaurants || JSON.parse(restaurants).length === 0) {
        Alert.alert("Error", "Please add restaurants first.");
        return;
      }

      navigation.navigate("WhosGoingScreen");
    } catch (err) {
      Alert.alert("Error", "Something went wrong.");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TouchableOpacity onPress={startDecision}>
        <Image
          source={require("../../assets/icon.png")}
          style={{ width: 180, height: 180 }}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={{ marginTop: 20, fontSize: 22 }}>
        Tap image to start
      </Text>
    </View>
  );
}