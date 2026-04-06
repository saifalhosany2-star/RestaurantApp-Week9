import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ListScreen from "./listScreen";
import AddScreen from "./addScreen";

const Stack = createNativeStackNavigator();

export default function PeopleScreen() {
  return (
    <Stack.Navigator initialRouteName="PeopleMain">
      <Stack.Screen
        name="PeopleMain"
        component={ListScreen}
        options={{ title: "People" }}
      />
      <Stack.Screen
        name="AddPerson"
        component={AddScreen}
        options={{ title: "Add Person" }}
      />
    </Stack.Navigator>
  );
}