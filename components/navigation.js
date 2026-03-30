import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import RestaurantsScreen from "../screens/restaurants/restaurantsScreen";
import PeopleScreen from "../screens/people/peopleScreen";
import DecisionScreen from "../screens/decision/decisionScreen";

const Tab = createMaterialTopTabNavigator();

export default function Navigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          paddingTop: 10,
          height: 60,
        },
      }}
    >
      <Tab.Screen name="Restaurants" component={RestaurantsScreen} />
      <Tab.Screen name="People" component={PeopleScreen} />
      <Tab.Screen name="Decision" component={DecisionScreen} />
    </Tab.Navigator>
  );
}