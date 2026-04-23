import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LanguageScreen() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = ["English", "Kannada", "Tamil", "Hindi", "Malayalam"];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24 }}>
        <View className="items-center mt-10">
          <Text className="text-4xl font-bold text-black">Hyppin</Text>
          <Text className="text-gray-500 text-center mt-1">
            Your Local Market, One Tap Away!
          </Text>
        </View>

        <View className="flex-1 items-center justify-center my-10">
          <View className="bg-yellow-50 p-6 rounded-full mb-6">
            <Ionicons name="language-outline" size={60} color="#EAB308" />
          </View>

          <Text className="text-2xl font-bold text-black">
            Choose your Language
          </Text>
          <Text className="text-gray-400 mt-2">
            Please select your language
          </Text>

          <View className="w-full mt-8 border-t border-gray-100">
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang}
                onPress={() => setSelectedLanguage(lang)}
                className={`flex-row items-center justify-between p-5 border-b border-gray-100 ${
                  selectedLanguage === lang ? "bg-yellow-50" : ""
                }`}
              >
                <Text
                  className={`text-lg ${selectedLanguage === lang ? "font-bold text-black" : "text-gray-600"}`}
                >
                  {lang}
                </Text>
                {selectedLanguage === lang && (
                  <Ionicons name="checkmark-circle" size={20} color="#EAB308" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          className="bg-hyppinYellow p-5 rounded-2xl items-center shadow-sm"
          onPress={() => router.push("/login")}
        >
          <Text className="text-black font-bold text-lg">Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
