import AsyncStorage from "@react-native-async-storage/async-storage";
import Checkbox from "expo-checkbox";
import { useEffect, useState } from "react";
import {
    Alert,
    BackHandler,
    FlatList,
    Text,
    TouchableOpacity,
    View
} from "react-native";
const STORAGE_KEY = "people_new2";
export default function WhosGoingScreen({ navigation }) {
  const [people, setPeople] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    loadPeople();
  }, []);

  useEffect(() => {
    const backAction = () => {
      Alert.alert("Hold up!", "Are you sure you want to go back?", [
        { text: "No", style: "cancel" },
        { text: "Yes", onPress: () => navigation.goBack() }
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  const loadPeople = async () => {
    try {
      const peopleData = await AsyncStorage.getItem(STORAGE_KEY);
      if (peopleData) {
        const parsedPeople = JSON.parse(peopleData);
        setPeople(parsedPeople);
        setSelected(new Array(parsedPeople.length).fill(false));
      }
    } catch (error) {
      Alert.alert("Error", "Could not load people");
    }
  };

  const toggleSelection = (index) => {
    const updatedSelected = [...selected];
    updatedSelected[index] = !updatedSelected[index];
    setSelected(updatedSelected);
  };

  const handleNext = () => {
    const selectedParticipants = people
      .map((person, index) =>
        selected[index] ? { ...person, vetoed: "no" } : null
      )
      .filter(Boolean);

    if (selectedParticipants.length === 0) {
      Alert.alert("Come on now!", "You must select at least one person");
      return;
    }

    navigation.navigate("PreFiltersScreen", {
      participants: selectedParticipants
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headline}>Who's Going?</Text>

      <FlatList
        style={styles.list}
        data={people}
      keyExtractor={(item, index) => item.key || item.id || index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => toggleSelection(index)}
          >
            <Text style={styles.name}>
  {item.name}
</Text>

            <Checkbox
              value={selected[index] || false}
              onValueChange={() => toggleSelection(index)}
            />
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 20,
    alignItems: "center"
  },
  headline: {
    fontSize: 30,
    marginBottom: 20
  },
  list: {
    width: "94%"
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    paddingTop: 15,
    paddingBottom: 15
  },
  name: {
    fontSize: 18
  },
  button: {
    marginTop: 20,
    backgroundColor: "#1976d2",
    paddingVertical: 12,
    width: "94%",
    alignItems: "center",
    borderRadius: 8
  },
  buttonText: {
    color: "#fff",
    fontSize: 18
  }
};