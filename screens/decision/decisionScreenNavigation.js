import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DecisionScreen from "./decisionScreen";
import WhosGoingScreen from "./whosGoingScreen";
import PreFiltersScreen from "./preFiltersScreen";
import ChoiceScreen from "./choiceScreen";
import PostChoiceScreen from "./postChoiceScreen";

const Stack = createNativeStackNavigator();

export default function DecisionScreenNavigation() {
  return (
    <Stack.Navigator initialRouteName="DecisionMain">
      <Stack.Screen
        name="DecisionMain"
        component={DecisionScreen}
        options={{ title: "Decision" }}
      />
      <Stack.Screen
        name="WhosGoingScreen"
        component={WhosGoingScreen}
        options={{ title: "Who's Going?" }}
      />
      <Stack.Screen
        name="PreFiltersScreen"
        component={PreFiltersScreen}
        options={{ title: "Pre-Filters" }}
      />
      <Stack.Screen
        name="ChoiceScreen"
        component={ChoiceScreen}
        options={{ title: "Choice" }}
      />
      <Stack.Screen
        name="PostChoiceScreen"
        component={PostChoiceScreen}
        options={{ title: "Final Choice" }}
      />
    </Stack.Navigator>
  );
}