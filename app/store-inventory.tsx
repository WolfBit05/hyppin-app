// app/store-inventory.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import your powerful new components!
import InventorySidebar from "../components/Shop/InventorySidebar";
import ProductCard from "../components/Shop/ProductCard";

export default function StoreInventoryScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Fruits");

  const sidebarCategories = [
    { name: "Dairy", image: require("../assets/icons/apple.png") },
    { name: "Fruits", image: require("../assets/icons/apple.png") },
    { name: "Vegetables", image: require("../assets/icons/apple.png") },
    { name: "Oil", image: require("../assets/icons/apple.png") },
    { name: "Rice", image: require("../assets/icons/apple.png") },
    { name: "Tea", image: require("../assets/icons/apple.png") },
  ];

  const filters = ["Filter", "Sort", "50% Discount", "Discount"];

  const products = [
    {
      id: 1,
      name: "Apple Poland",
      qty: "4pcs (500g)",
      price: "$200",
      oldPrice: "$300",
      discount: "20%",
      image: require("../assets/icons/apple.png"),
    },
    {
      id: 2,
      name: "Strawberry",
      qty: "4pcs (500g)",
      price: "$200",
      oldPrice: "$300",
      discount: "20%",
      image: require("../assets/icons/apple.png"),
    },
    {
      id: 3,
      name: "Papaya",
      qty: "4pcs (500g)",
      price: "$200",
      oldPrice: "$300",
      discount: "20%",
      image: require("../assets/icons/apple.png"),
    },
    {
      id: 4,
      name: "Banana",
      qty: "4pcs (500g)",
      price: "$200",
      oldPrice: "$300",
      discount: "20%",
      image: require("../assets/icons/apple.png"),
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      {/* 1. STICKY HEADER */}
      <View className="flex-row items-center justify-between px-5 py-3 border-b border-gray-100">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>
          <Text className="text-base font-bold text-black">Fresh Mart</Text>
        </View>
        <TouchableOpacity className="bg-[#FFF4CC] w-8 h-8 rounded-lg items-center justify-center">
          <Ionicons name="bag-handle" size={16} color="#F59E0B" />
        </TouchableOpacity>
      </View>

      {/* 2. MAIN SPLIT LAYOUT */}
      <View className="flex-row flex-1">
        {/* LEFT SIDEBAR COMPONENT */}
        <InventorySidebar
          categories={sidebarCategories}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        {/* RIGHT CONTENT AREA */}
        <View className="flex-1 bg-white">
          <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
            {/* Search Bar */}
            <View className="px-4 mt-4">
              <View className="flex-row items-center bg-white border border-gray-200 rounded-lg px-3 py-2">
                <Ionicons name="search-outline" size={18} color="#9CA3AF" />
                <TextInput
                  className="flex-1 text-sm ml-2 text-black"
                  placeholder="Search fruits, vegetable"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Filter Chips */}
            <View className="pl-4 mt-3 mb-2">
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {filters.map((filter, index) => (
                  <TouchableOpacity
                    key={index}
                    className="flex-row items-center border border-blue-200 rounded-md px-2 py-1 mr-2"
                  >
                    <Text className="text-[10px] text-[#2D60FF] font-medium">
                      {filter}
                    </Text>
                    {(filter === "Filter" || filter === "Sort") && (
                      <Ionicons
                        name="chevron-down"
                        size={10}
                        color="#2D60FF"
                        style={{ marginLeft: 4 }}
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* PRODUCT CARDS COMPONENT MAP */}
            <View className="flex-row flex-wrap justify-between px-4 pt-4 pb-10">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => console.log(`Added ${product.name} to cart!`)}
                />
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}
