// components/Shop/ProductCard.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 1. Blueprint for a Product
export interface Product {
  id: number;
  name: string;
  qty: string;
  price: string;
  oldPrice: string;
  discount: string;
  image: ImageSourcePropType | any;
}

// 2. Blueprint for the Component's Props
interface ProductCardProps {
  product: Product;
  onAdd?: () => void; // We add this so later we can hook it up to a Shopping Cart!
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View className="w-[48%] mb-6">
      {/* Image & Badges Container */}
      <View className="bg-[#F8F9FA] rounded-2xl aspect-square items-center justify-center relative mb-3 border border-gray-100">
        <Image
          source={product.image}
          style={{ width: "60%", height: "60%" }}
          resizeMode="contain"
        />

        {/* Discount Badge */}
        <View className="absolute top-2 right-2 bg-[#2D60FF] rounded-full px-1.5 py-0.5">
          <Text className="text-[9px] font-bold text-white">
            {product.discount}
          </Text>
        </View>

        {/* Yellow Add Button */}
        <TouchableOpacity
          onPress={onAdd}
          className="absolute -bottom-3 right-2 bg-[#FFC107] rounded-full px-4 py-1.5 shadow-sm border-2 border-white elevation-2"
        >
          <Text className="text-[10px] font-bold text-black">Add</Text>
        </TouchableOpacity>
      </View>

      {/* Product Details */}
      <View className="px-1 mt-2">
        <View className="flex-row items-center mb-1">
          <Ionicons name="heart-outline" size={12} color="#9CA3AF" />
          <Text className="text-[9px] text-gray-500 ml-1">{product.qty}</Text>
        </View>

        <Text className="text-xs font-bold text-black mb-1 leading-tight">
          {product.name}
        </Text>

        <View className="flex-row items-center">
          <Text className="text-xs font-bold text-black mr-2">
            {product.price}
          </Text>
          <Text className="text-[10px] text-gray-400 line-through">
            {product.oldPrice}
          </Text>
        </View>
      </View>
    </View>
  );
}
