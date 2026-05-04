import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState("All");

  // ✅ Image paths (correct based on your setup)
  const images = {
    all: require("../../assets/categories/all.png"),
    groceries: require("../../assets/categories/groceries.png"),
    clothes: require("../../assets/categories/clothes.png"),
    fresh: require("../../assets/categories/fresh.png"),
    electronics: require("../../assets/categories/electron.png"),
  };

  // banner image
  const bannerImage = require("../../assets/banner/banner1.png");

  const topCategories = [
    { name: "All", image: images.all },
    { name: "Groceries", image: images.groceries },
    { name: "Clothes", image: images.clothes },
    { name: "Fresh", image: images.fresh },
    { name: "Electronics", image: images.electronics },
  ];

  const groceries = [
    { name: "Dairy", image: require("../../assets/icons/dairy.png") },
    { name: "Fruits", image: require("../../assets/icons/fruits.png") },
    { name: "Vegetables", image: require("../../assets/icons/vegetables.png") },
    { name: "Oil", image: require("../../assets/icons/oil.png") },
    { name: "Rice", image: require("../../assets/icons/rice.png") },
    { name: "Tea", image: require("../../assets/icons/tea.png") },
    { name: "Pulses", image: require("../../assets/icons/pulses.png") },
    { name: "Apple", image: require("../../assets/icons/apple.png") },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* HEADER */}
      <View
        style={{
          backgroundColor: "#EAECEE",
          paddingHorizontal: 20,
          paddingTop: 10,
          paddingBottom: 20,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
          marginBottom: 15,
        }}
      >
        {/* SEARCH */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#fff",
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 10,
            marginBottom: 15,
          }}
        >
          <Ionicons name="search-outline" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Search shops, fruits..."
            placeholderTextColor="#9CA3AF"
            style={{ flex: 1, marginLeft: 8 }}
          />
          <Ionicons name="mic-outline" size={20} color="#9CA3AF" />
        </View>

        {/* LOCATION */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View
            style={{
              backgroundColor: "#000",
              width: 32,
              height: 32,
              borderRadius: 16,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="location-sharp" size={18} color="#fff" />
          </View>
          <View style={{ marginLeft: 10 }}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>Home</Text>
            <Text style={{ fontSize: 12, color: "#6B7280" }}>
              Tharika gowda nilaya, kothanure
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* BANNER */}
        <View
          style={{
            backgroundColor: "#6E22F5",
            borderRadius: 16,
            padding: 16,
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
            overflow: "hidden",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ color: "#fff", fontSize: 12 }}>Neil Store</Text>
            <Text
              style={{
                color: "#fff",
                fontSize: 22,
                fontWeight: "bold",
                marginTop: 4,
              }}
            >
              Starting at 99
            </Text>
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                marginTop: 4,
              }}
            >
              Fruits, strawberry & avocado
            </Text>
          </View>
          <Image
            source={bannerImage}
            style={{ width: 120, height: 100 }}
            resizeMode="contain"
          />
        </View>

        {/* CATEGORIES */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {topCategories.map((cat) => {
            const isActive = activeCategory === cat.name;

            return (
              <TouchableOpacity
                key={cat.name}
                onPress={() => setActiveCategory(cat.name)}
                style={{ alignItems: "center", marginRight: 18 }}
                activeOpacity={0.7}
              >
                <View
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 18,
                    backgroundColor: isActive ? "#FFF4CC" : "#F3F4F6",
                    overflow: "hidden",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={cat.image}
                    style={{ width: "210%", height: "205%" }}
                    resizeMode="contain"
                  />
                </View>

                <Text
                  style={{
                    fontSize: 12,
                    marginTop: 6,
                    fontWeight: "600",
                    color: isActive ? "#000" : "#6B7280",
                  }}
                >
                  {cat.name}
                </Text>

                {isActive && (
                  <View
                    style={{
                      height: 3,
                      width: 20,
                      backgroundColor: "#FFC107",
                      borderRadius: 5,
                      marginTop: 4,
                    }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* GROCERIES */}
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginTop: 20,
            marginBottom: 15,
          }}
        >
          Groceries
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {groceries.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{ width: "22%", alignItems: "center", marginBottom: 18 }}
            >
              <View
                style={{
                  width: "100%",
                  aspectRatio: 1,
                  backgroundColor: "#f5f3a53b",
                  borderRadius: 16,
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                }}
              >
                <Image
                  source={item.image}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode="contain"
                />
              </View>

              <Text style={{ fontSize: 12, marginTop: 5 }}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
