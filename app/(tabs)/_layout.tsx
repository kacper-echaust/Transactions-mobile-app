import { colors } from "@/src/theme/colors";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import React from "react";
import AddTransactionFAB from "../../src/components/AddTransactionFAB";
const TabsOptions = {
  tabBarShowLabel: false,
  tabBarActiveTintColor: colors.primary,
  tabBarInactiveTintColor: colors.secondary,
  tabBarStyle: {
    height: 50,
    backgroundColor: colors.background,
    border: "none",
  },
  headerShown: false,
};

const _layout = () => {
  return (
    <Tabs screenOptions={TabsOptions}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          tabBarIcon: ({ color }) => (
            <Entypo name="list" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="new-transaction"
        options={{
          tabBarIcon: ({ focused }) => <AddTransactionFAB focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color }) => (
            <AntDesign name="user" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="settings" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
