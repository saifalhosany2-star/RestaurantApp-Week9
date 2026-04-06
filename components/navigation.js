import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { View, Platform, StatusBar } from "react-native";

import RestaurantScreenNavigation from "../screens/restaurants/restaurantScreenNavigation";
import PeopleScreenNavigation from "../screens/people/peopleScreen";
import DecisionScreenNavigation from "../screens/decision/decisionScreenNavigation";

const Tab = createMaterialTopTabNavigator();

export default function Navigation() {
  const topSpace =
    Platform.OS === "android" ? (StatusBar.currentHeight || 0) + 8 : 8;

  return (
    <View style={{ flex: 1, paddingTop: topSpace, backgroundColor: "#fff" }}>
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: {
            fontSize: 14,
            textTransform: "none",
          },
          tabBarStyle: {
            backgroundColor: "#fff",
          },
          sceneContainerStyle: {
            backgroundColor: "#F0F0F0",
          },
        }}
      >
        <Tab.Screen name="Restaurants" component={RestaurantScreenNavigation} />
        <Tab.Screen name="People" component={PeopleScreenNavigation} />
        <Tab.Screen name="Decision" component={DecisionScreenNavigation} />
      </Tab.Navigator>
    </View>
  );
}