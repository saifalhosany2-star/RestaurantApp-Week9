import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

export default function ChoiceScreen({ navigation, route }) {
  const initialParticipants = route?.params?.participants || [];
  const initialRestaurants = route?.params?.restaurants || [];

  const [participants, setParticipants] = useState(
    initialParticipants.map((p, index) => ({
      ...p,
      key: p.key || String(index + 1),
      vetoed: p.vetoed || "no",
    }))
  );

  const [restaurants, setRestaurants] = useState(
    initialRestaurants.map((r, index) => ({
      ...r,
      key: r.key || String(index + 1),
    }))
  );

  const [selectedVisible, setSelectedVisible] = useState(false);
  const [vetoVisible, setVetoVisible] = useState(false);
  const [chosenRestaurant, setChosenRestaurant] = useState(null);

  const vetoDisabled = useMemo(
    () => !participants.some((p) => p.vetoed === "no"),
    [participants]
  );

  const selectRandomRestaurant = () => {
    if (restaurants.length === 0) {
      Alert.alert("No Restaurants", "There are no restaurants left.");
      return;
    }

    const randomIndex = Math.floor(Math.random() * restaurants.length);
    setChosenRestaurant(restaurants[randomIndex]);
    setSelectedVisible(true);
  };

  const handleAccept = () => {
    if (!chosenRestaurant) return;

    setSelectedVisible(false);
    navigation.navigate("PostChoiceScreen", {
      chosenRestaurant,
    });
  };

  const handleVetoPress = () => {
    if (!chosenRestaurant) return;
    setSelectedVisible(false);
    setVetoVisible(true);
  };

  const handleVetoBy = (person) => {
    const updatedParticipants = participants.map((p) =>
      p.key === person.key ? { ...p, vetoed: "yes" } : p
    );

    const updatedRestaurants = restaurants.filter(
      (r) => r.key !== chosenRestaurant.key
    );

    setParticipants(updatedParticipants);
    setRestaurants(updatedRestaurants);
    setVetoVisible(false);

    if (updatedRestaurants.length === 0) {
      Alert.alert("Game Over", "No restaurants left after veto.");
      navigation.goBack();
      return;
    }

    if (updatedRestaurants.length === 1) {
      navigation.navigate("PostChoiceScreen", {
        chosenRestaurant: updatedRestaurants[0],
      });
      return;
    }

    const stillCanVeto = updatedParticipants.some((p) => p.vetoed === "no");
    if (!stillCanVeto) {
      Alert.alert("No More Vetos", "Everyone has already used their veto.");
    }
  };

  const renderParticipantName = (item) => {
    if (item.name) return item.name;
    return `${item.firstName || ""} ${item.lastName || ""} (${item.relationship || ""})`.trim();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headline}>Choice Screen</Text>

      <FlatList
        style={styles.choiceScreenListContainer}
        data={participants.filter(Boolean)}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={styles.choiceScreenListItem}>
            <Text style={styles.choiceScreenListItemName}>
              {renderParticipantName(item)}
            </Text>
            <Text>Vetoed: {item.vetoed || "no"}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.mainButton} onPress={selectRandomRestaurant}>
        <Text style={styles.mainButtonText}>RANDOMLY CHOOSE</Text>
      </TouchableOpacity>

      <Modal visible={selectedVisible} animationType="slide" transparent={false}>
        {chosenRestaurant ? (
          <View style={styles.selectedContainer}>
            <View style={styles.selectedInnerContainer}>
              <Text style={styles.selectedName}>{chosenRestaurant.name}</Text>

              <View style={styles.selectedDetails}>
                <Text style={styles.selectedDetailsLine}>
                  {"★".repeat(Number(chosenRestaurant.rating || 0))}
                </Text>
                <Text style={styles.selectedDetailsLine}>
                  {chosenRestaurant.cuisine} restaurant
                </Text>
                <Text style={styles.selectedDetailsLine}>
                  Price: {"$".repeat(Number(chosenRestaurant.price || 0))}
                </Text>
                <Text style={styles.selectedDetailsLine}>
                  Delivery:{" "}
                  {chosenRestaurant.delivery === true ||
                  chosenRestaurant.delivery === "true" ||
                  chosenRestaurant.delivery === "Yes" ||
                  chosenRestaurant.delivery === "yes"
                    ? "Yes"
                    : "No"}
                </Text>
              </View>

              <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
                <Text style={styles.buttonText}>ACCEPT</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.vetoButton, vetoDisabled && styles.disabledButton]}
                onPress={handleVetoPress}
                disabled={vetoDisabled}
              >
                <Text style={styles.buttonText}>VETO</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.selectedContainer}>
            <Text>No restaurant selected.</Text>
          </View>
        )}
      </Modal>

      <Modal
        visible={vetoVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => {}}
      >
        <View style={styles.vetoContainer}>
          <View style={styles.vetoContainerInner}>
            <Text style={styles.vetoHeadline}>Who is vetoing?</Text>

            <ScrollView style={styles.vetoScrollViewContainer}>
              {participants
                .filter((p) => p.vetoed === "no")
                .map((p) => (
                  <TouchableOpacity
                    key={p.key}
                    style={styles.vetoParticipantContainer}
                    onPress={() => handleVetoBy(p)}
                  >
                    <Text style={styles.vetoParticipantName}>
                      {renderParticipantName(p)}
                    </Text>
                  </TouchableOpacity>
                ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.neverMindButton}
              onPress={() => {
                setVetoVisible(false);
                setSelectedVisible(true);
              }}
            >
              <Text style={styles.buttonText}>NEVER MIND</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F0F0",
  },
  headline: {
    fontSize: 30,
    marginBottom: 20,
  },
  choiceScreenListContainer: {
    width: "94%",
  },
  choiceScreenListItem: {
    flexDirection: "row",
    marginTop: 4,
    marginBottom: 4,
    borderBottomWidth: 2,
    borderColor: "#e0e0e0",
    alignItems: "center",
    paddingBottom: 8,
  },
  choiceScreenListItemName: {
    flex: 1,
  },
  mainButton: {
    width: "94%",
    backgroundColor: "#1E88E5",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  mainButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  selectedContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#F0F0F0",
  },
  selectedInnerContainer: {
    alignItems: "center",
  },
  selectedName: {
    fontSize: 32,
  },
  selectedDetails: {
    paddingTop: 50,
    paddingBottom: 50,
    alignItems: "center",
  },
  selectedDetailsLine: {
    fontSize: 18,
    marginBottom: 10,
  },
  acceptButton: {
    width: "94%",
    backgroundColor: "#43A047",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14,
  },
  vetoButton: {
    width: "94%",
    backgroundColor: "#E53935",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.5,
  },
  vetoContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#F0F0F0",
  },
  vetoContainerInner: {
    alignItems: "center",
  },
  vetoHeadline: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },
  vetoScrollViewContainer: {
    maxHeight: "50%",
    width: "90%",
  },
  vetoParticipantContainer: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  vetoParticipantName: {
    fontSize: 22,
    textAlign: "center",
  },
  neverMindButton: {
    width: "94%",
    backgroundColor: "#1E88E5",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});