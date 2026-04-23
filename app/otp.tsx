import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OtpScreen() {
  const router = useRouter();
  const [timer, setTimer] = useState(10); // 0:10 timer from your PDF

  // Simple countdown logic for the Resend OTP timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  return (
    <SafeAreaView className="flex-1 bg-white p-6">
      <View className="flex-1 justify-center">
        <Text className="text-3xl font-bold mb-2">Enter OTP Code</Text>
        <Text className="text-gray-500 mb-8">
          Enter a 6 digit otp sent to{" "}
          <Text className="text-black font-bold">+91 8100135678</Text>
        </Text>

        {/* 6-Digit Input Row Placeholder */}
        <View className="flex-row justify-between mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <View
              key={i}
              className="w-12 h-14 border-b-2 border-gray-300 items-center justify-center"
            >
              <TextInput
                className="text-2xl font-bold"
                keyboardType="number-pad"
                maxLength={1}
              />
            </View>
          ))}
        </View>

        <View className="flex-row items-center mb-10">
          <Text className="text-gray-400">Did n&apos t get otp </Text>
          <TouchableOpacity disabled={timer > 0}>
            <Text
              className={`font-bold ${timer > 0 ? "text-gray-300" : "text-black"}`}
            >
              Resend Otp
            </Text>
          </TouchableOpacity>
          <Text className="ml-auto text-gray-500">
            0:{timer < 10 ? `0${timer}` : timer}
          </Text>
        </View>

        {/* Continue to Home Button */}
        <TouchableOpacity
          className="bg-hyppinYellow p-5 rounded-2xl items-center"
          // This moves the user into the tab system
          onPress={() => router.replace("/(tabs)/home")}
        >
          <Text className="text-black font-bold text-lg">Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
