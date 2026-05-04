// app/(tabs)/shops.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import your shiny new components!
import CategoryList from "../../components/Shop/CategoryList";
import StoreCard from "../../components/Shop/StoreCard";

export default function ShopScreen() {
  const [activeCategory, setActiveCategory] = useState("Apple");

  const categories = [
    { name: "Apple", image: require("../../assets/icons/apple.png") },
    { name: "Grapes", image: require("../../assets/icons/apple.png") },
    { name: "Juices", image: require("../../assets/icons/apple.png") },
    { name: "Berries", image: require("../../assets/icons/apple.png") },
    { name: "Beauty", image: require("../../assets/icons/apple.png") },
  ];

  const filters = [
    "Filter",
    "Under 200",
    "50% Discount",
    "Discounts",
    "Distance",
  ];

  const stores = [
    {
      id: 1,
      name: "Fresh Mart",
      product: "Green Apple",
      price: "$25",
      time: "4 mins",
      distance: "1.2 KM",
      rating: "3.8",
      image:
        "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=500&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Neil Store",
      product: "Green Apple",
      price: "$25",
      time: "4 mins",
      distance: "1.2 KM",
      rating: "4.2",
      image:
        "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=500&auto=format&fit=crop",
    },
  ];

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#fff" }}
      edges={["right", "left"]}
    >
      {/* HEADER */}
      <View className="bg-[#2D60FF] pt-14 pb-4 px-5 rounded-b-xl">
        <View className="flex-row items-center bg-white rounded-full px-4 py-3 shadow-sm">
          <Ionicons name="search-outline" size={20} color="#9CA3AF" />
          <TextInput
            className="flex-1 text-base ml-2 text-black"
            placeholder="Search shops, fruits..."
            placeholderTextColor="#9CA3AF"
          />
          <TouchableOpacity>
            <Ionicons name="mic-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 bg-white"
        showsVerticalScrollIndicator={false}
      >
        {/* COMPONENT 1: Categories */}
        <CategoryList
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* FILTERS */}
        <View className="mt-8 px-5">
          <Text className="text-lg font-bold text-black mb-3">
            Shop by stores
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4"
          >
            {filters.map((filter, index) => (
              <TouchableOpacity
                key={index}
                className="flex-row items-center border border-gray-300 rounded-lg px-3 py-1.5 mr-3"
              >
                <Text className="text-xs text-gray-700 font-medium">
                  {filter}
                </Text>
                {index === 0 && (
                  <Ionicons
                    name="chevron-down"
                    size={14}
                    color="#374151"
                    style={{ marginLeft: 4 }}
                  />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* COMPONENT 2: Store Cards */}
        <View className="px-5">
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </View>

        <View className="h-28" />
      </ScrollView>
    </SafeAreaView>
  );
}
