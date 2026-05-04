import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: "#000000",
          tabBarInactiveTintColor: "#6B7280",
          tabBarStyle: {
            height: 90, // INCREASED: from 70 to 90
            paddingBottom: 30, // INCREASED: from 10 to 30 to clear Android buttons
            paddingTop: 10,
            backgroundColor: "#FFFFFF",
            borderTopWidth: 1,
            borderTopColor: "#E5E7EB",
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "bold",
            marginTop: 4,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={26} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="shops"
          options={{
            title: "Shops",
            tabBarIcon: ({ color }) => (
              <Ionicons name="storefront" size={26} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="cart"
          options={{
            title: "",
            tabBarIcon: () => null,
          }}
          listeners={() => ({ tabPress: (e) => e.preventDefault() })}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: "Favorites",
            tabBarIcon: ({ color }) => (
              <Ionicons name="heart" size={26} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            tabBarIcon: ({ color }) => (
              <Ionicons name="settings" size={26} color={color} />
            ),
          }}
        />
      </Tabs>

      {/* --- THE MAGIC CURVED CUTOUT & FLOATING BUTTON --- */}
      <View
        style={[
          StyleSheet.absoluteFillObject,
          { justifyContent: "flex-end", alignItems: "center" },
        ]}
        pointerEvents="box-none"
      >
        {/* The Eraser */}
        <View
          style={{
            width: 82,
            height: 20,
            backgroundColor: "#FFFFFF",
            marginBottom: 80, // INCREASED: from 60 to 80
            position: "absolute",
          }}
        />
        {/* The U-Shape Notch */}
        <View
          style={{
            width: 76,
            height: 38,
            backgroundColor: "#FFFFFF",
            borderBottomLeftRadius: 38,
            borderBottomRightRadius: 38,
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderTopWidth: 0,
            marginBottom: 52, // INCREASED: from 32 to 52
            position: "absolute",
          }}
        />
        {/* The Yellow Cart Button */}
        <TouchableOpacity
          style={{
            backgroundColor: "#FFC107",
            width: 58,
            height: 58,
            borderRadius: 29,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 60, // INCREASED: from 40 to 60
            elevation: 6,
            shadowColor: "#000",
            shadowOpacity: 0.3,
            shadowRadius: 5,
            shadowOffset: { width: 0, height: 3 },
          }}
        >
          <Ionicons name="cart" size={28} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
