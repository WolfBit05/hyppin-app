import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StoreDetailsScreen() {
  const router = useRouter();

  // Dummy data for the Groceries grid
  const groceries = [
    { name: "Dairy", image: require("../assets/icons/apple.png") }, // Replace with your actual icons!
    { name: "Fruits", image: require("../assets/icons/apple.png") },
    { name: "Vegetables", image: require("../assets/icons/apple.png") },
    { name: "Oil", image: require("../assets/icons/apple.png") },
    { name: "Rice", image: require("../assets/icons/apple.png") },
    { name: "Tea and Coffe", image: require("../assets/icons/apple.png") },
    { name: "Pulses", image: require("../assets/icons/apple.png") },
    { name: "Oil", image: require("../assets/icons/apple.png") },
  ];

  return (
    <View className="flex-1 bg-white">
      {/* 1. BLUE HEADER BACKGROUND */}
      <SafeAreaView className="bg-[#2D60FF]" edges={["top"]}>
        {/* Top Header with Back Button */}
        <View className="flex-row items-center px-5 py-4">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-white text-lg font-bold flex-1 text-center mr-8">
            Store Details
          </Text>
        </View>
      </SafeAreaView>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* 2. STORE INFO CARD (Overlapping the blue header slightly) */}
        <View className="px-5 -mt-2 relative z-10">
          <View className="bg-white rounded-2xl p-4 shadow-sm elevation-4 border border-gray-100">
            {/* Top Row: Logo, Name, Share */}
            <View className="flex-row justify-between items-start">
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-3 border border-gray-200">
                  <Text className="text-[10px] font-bold text-green-600">
                    D<Text className="text-orange-500">Mart</Text>
                  </Text>
                </View>
                <View>
                  <Text className="text-lg font-bold text-black">
                    Fresh Mart
                  </Text>
                  <Text className="text-xs text-gray-500 mt-0.5">
                    vegetables • superfood • grocery
                  </Text>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="share-social-outline" size={20} color="black" />
              </TouchableOpacity>
            </View>

            {/* Bottom Row: Time, Distance, Rating */}
            <View className="flex-row justify-between items-center mt-4">
              <View className="flex-row items-center space-x-4">
                <View className="flex-row items-center mr-4">
                  <Ionicons name="time" size={16} color="#F97316" />
                  <Text className="text-xs font-bold text-black ml-1">
                    4 mins
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="location-outline" size={16} color="#6B7280" />
                  <Text className="text-xs font-medium text-gray-600 ml-1">
                    1.2 KM
                  </Text>
                </View>
              </View>
              <View className="bg-green-600 rounded-md flex-row items-center px-1.5 py-0.5">
                <Ionicons name="star" size={10} color="white" />
                <Text className="text-xs font-bold text-white ml-1">3.8</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 3. PROMO BANNER */}
        <View className="px-5 mt-5">
          <View className="bg-[#F5EDFF] rounded-xl p-4">
            <Text className="text-[#8B5CF6] font-bold text-sm">
              Get 10% off on all your order with coupon FREEDEL
            </Text>
            <Text className="text-[#8B5CF6] text-xs mt-1 italic opacity-80">
              Only orders above $200
            </Text>
          </View>
        </View>

        {/* 4. SEARCH BAR */}
        <View className="px-5 mt-5">
          <View className="flex-row items-center bg-white rounded-xl px-4 py-3 border border-gray-200 shadow-sm">
            <Ionicons name="search-outline" size={20} color="#9CA3AF" />
            <TextInput
              className="flex-1 text-base ml-2 text-black"
              placeholder="Search shops, fruits,"
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity className="mr-3">
              <Ionicons name="mic-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="scan-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 5. CATEGORIES GRID (Groceries) */}
        <View className="mt-6 px-5">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-black">Groceries</Text>

            {/* ✅ CORRECTED: Added onPress router push to store-inventory */}
           <TouchableOpacity onPress={() => router.push("/store-inventory" as any)}>
              <Text className="text-xs font-medium text-gray-500 underline">
                view more
              </Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row flex-wrap justify-between">
            {groceries.map((item, index) => (
              <TouchableOpacity
                key={index}
                className="w-[22%] items-center mb-5"
              >
                <View className="w-full aspect-square bg-[#FCF8EC] rounded-2xl items-center justify-center mb-2 overflow-hidden border border-[#F3EFE3]">
                  <Image
                    source={item.image}
                    style={{ width: 40, height: 40 }}
                    resizeMode="contain"
                  />
                </View>
                <Text className="text-[10px] text-center text-black font-medium leading-tight">
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 6. PERSONAL SECTION (Stub) */}
        <View className="mt-2 px-5 mb-10">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-black">Personal</Text>

            {/* ✅ CORRECTED: Added onPress here too, just in case! */}
           <TouchableOpacity onPress={() => router.push("/store-inventory" as any)}>
              <Text className="text-xs font-medium text-gray-500 underline">
                view more
              </Text>
            </TouchableOpacity>
          </View>
          {/* Add more items here later if needed */}
        </View>
      </ScrollView>
    </View>
  );
}
