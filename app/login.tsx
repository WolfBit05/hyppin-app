import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [accepted, setAccepted] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-white p-6">
      {/* Changed to justify-between to push the button down */}
      <View className="flex-1 justify-between">
        {/* TOP CONTENT GROUP */}
        <View>
          {/* Header Section */}
          <View className="items-center mt-10 mb-16">
            <Text className="text-4xl font-bold text-black">Hyppin</Text>
            <Text className="text-gray-500 mt-1">
              Your Local Market, One Tap Away!
            </Text>
          </View>

          {/* Form Section */}
          <View>
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold">Login or Sign Up</Text>
              <TouchableOpacity onPress={() => router.push("/home")}>
                <Text className="text-gray-400 font-bold">Skip</Text>
              </TouchableOpacity>
            </View>

            <Text className="text-gray-500 mb-2">Mobile Number</Text>

            {/* Phone Input Box */}
            <View className="flex-row items-center border border-gray-200 rounded-xl p-4 mb-6">
              <Text className="text-lg font-bold border-r border-gray-300 pr-3 mr-3">
                +91
              </Text>
              <TextInput
                className="flex-1 text-lg"
                placeholder="999-9999-999"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                maxLength={10}
              />
            </View>

            {/* Custom Checkbox */}
            <TouchableOpacity
              className="flex-row items-center mb-8"
              onPress={() => setAccepted(!accepted)}
            >
              <View
                className={`w-6 h-6 border rounded mr-3 items-center justify-center ${
                  accepted
                    ? "bg-hyppinYellow border-hyppinYellow"
                    : "border-gray-300"
                }`}
              >
                {accepted && <Text className="text-white text-xs">✓</Text>}
              </View>
              <Text className="text-gray-500 flex-1">
                I accept to{" "}
                <Text className="text-black font-bold">terms of service</Text>{" "}
                and <Text className="text-black font-bold">privacy policy</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* BOTTOM CONTENT GROUP (Continue Button) */}
        <TouchableOpacity
          className="bg-hyppinYellow p-5 rounded-2xl items-center mb-4"
          onPress={() => router.push("/otp")}
        >
          {/* Note: PDF shows "Add to cart" here, but "Continue" makes way more sense! */}
          <Text className="text-black font-bold text-lg">Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
