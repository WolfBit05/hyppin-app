// components/Shop/CategoryList.tsx
import React from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 1. We create a blueprint for what a single "Category" looks like
interface Category {
  name: string;
  image: ImageSourcePropType | any;
}

// 2. We create a blueprint for the props this component receives
interface CategoryListProps {
  categories: Category[];
  activeCategory: string;
  onSelectCategory: (categoryName: string) => void;
}

// 3. We tell the component to use our CategoryListProps blueprint
export default function CategoryList({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryListProps) {
  return (
    <View className="mt-6 px-5">
      <Text className="text-lg font-bold text-black mb-4">
        Shop by category
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((cat, index) => {
          const isActive = activeCategory === cat.name;

          return (
            <TouchableOpacity
              key={index}
              className="items-center mr-5"
              onPress={() => onSelectCategory(cat.name)}
            >
              <View
                className={`w-16 h-16 rounded-2xl overflow-hidden mb-2 items-center justify-center border ${
                  isActive
                    ? "border-[#2D60FF] bg-blue-50"
                    : "border-transparent bg-gray-100"
                }`}
              >
                <Image
                  source={cat.image}
                  style={{ width: 40, height: 40 }}
                  resizeMode="contain"
                />
              </View>
              <Text
                className={`text-xs font-medium ${isActive ? "text-[#2D60FF]" : "text-black"}`}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
