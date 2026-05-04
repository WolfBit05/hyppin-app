import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LocationScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* We apply padding here so the entire screen breathes evenly */}
      <View className="flex-1 p-5 justify-between">
        
        {/* TOP CONTENT GROUP */}
        <View>
          {/* Header */}
          <View className="flex-row items-center mb-6 mt-2">
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-xl font-bold ml-2 text-black">Location</Text>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center border border-gray-300 rounded-lg px-4 py-3 mb-6">
            <Ionicons name="search-outline" size={20} color="#9CA3AF" />
            <TextInput
              className="flex-1 text-base ml-2 text-black"
              placeholder="Try Kothanur, Bharatiya City"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Current Location Option */}
          <TouchableOpacity 
            className="flex-row items-center px-1"
            onPress={() => router.replace("/(tabs)/home")}
          >
            {/* Custom Blue Target Icon built exactly like the PDF */}
            <View className="w-5 h-5 rounded-full border-2 border-blue-600 items-center justify-center">
              <View className="w-2.5 h-2.5 bg-blue-600 rounded-full" />
            </View>
            
            <Text className="text-base font-bold ml-3 text-black">
              Use my current Location
            </Text>
          </TouchableOpacity>
        </View>

        {/* BOTTOM CONTENT GROUP (Done & Skip Buttons) */}
        <View className="mb-2">
          {/* Done Button */}
          <TouchableOpacity
            className="bg-hyppinYellow py-4 rounded-lg items-center mb-3"
            onPress={() => router.replace("/(tabs)/home")}
          >
            <Text className="text-black font-bold text-base">Done</Text>
          </TouchableOpacity>

          {/* Skip Button */}
          <TouchableOpacity
            className="bg-white py-4 rounded-lg items-center border border-gray-300"
            onPress={() => router.replace("/(tabs)/home")}
          >
            <Text className="text-black font-bold text-base">Skip</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}