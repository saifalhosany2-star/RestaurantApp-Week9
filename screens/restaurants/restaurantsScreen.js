import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ListScreen from "./listScreen";
import AddScreen from "./addScreen";

const Stack = createNativeStackNavigator();

export default function RestaurantsScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="RestaurantsList"
        component={ListScreen}
        options={{ title: "Restaurants" }}
      />
      <Stack.Screen
        name="AddRestaurant"
        component={AddScreen}
        options={{ title: "Add Restaurant" }}
      />
    </Stack.Navigator>
  );
}