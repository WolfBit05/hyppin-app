import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface Store {
  id: number;
  name: string;
  product: string;
  price: string;
  time: string;
  distance: string;
  rating: string;
  image: string;
}

interface StoreCardProps {
  store: Store;
}

export default function StoreCard({ store }: StoreCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push("/store" as any)}
      className="bg-white rounded-2xl mb-6 shadow-sm elevation-2 border border-gray-100 overflow-hidden"
    >
      {/* Top Half: Image */}
      <View className="w-full h-40 bg-gray-100 relative">
        <Image
          source={{ uri: store.image }}
          className="w-full h-full"
          resizeMode="cover"
        />

        {/* Price Tag */}
        <View className="absolute top-3 right-3 bg-white/90 rounded-md px-2 py-1 shadow-sm">
          <Text className="text-xs font-medium text-gray-700">
            {store.product}{" "}
            <Text className="font-bold text-black">{store.price}</Text>
          </Text>
        </View>

        {/* Time & Distance */}
        <View className="absolute bottom-3 right-3 bg-white/90 rounded-md px-2 py-1 flex-row items-center shadow-sm">
          <Ionicons name="time-outline" size={12} color="black" />
          <Text className="text-[10px] font-bold text-black ml-1">
            {store.time}{" "}
            <Text className="font-normal text-gray-500 ml-1">
              {store.distance}
            </Text>
          </Text>
        </View>
      </View>

      {/* Bottom Half: Store Info */}
      <View className="p-4 flex-row justify-between items-center">
        <Text className="text-base font-bold text-black">{store.name}</Text>

        <View className="bg-green-600 rounded-md flex-row items-center px-1.5 py-0.5">
          <Ionicons name="star" size={10} color="white" />
          <Text className="text-xs font-bold text-white ml-1">
            {store.rating}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
