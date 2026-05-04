// components/Shop/InventorySidebar.tsx
import React from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export interface SidebarCategory {
  name: string;
  image: ImageSourcePropType | any;
}

interface InventorySidebarProps {
  categories: SidebarCategory[];
  activeTab: string;
  onSelectTab: (tabName: string) => void;
}

export default function InventorySidebar({
  categories,
  activeTab,
  onSelectTab,
}: InventorySidebarProps) {
  return (
    <View className="w-[85px] border-r border-gray-100 pt-4">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {categories.map((cat, index) => {
          const isActive = activeTab === cat.name;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => onSelectTab(cat.name)}
              className="items-center mb-6"
            >
              <View
                className={`w-12 h-12 rounded-xl items-center justify-center mb-1 ${
                  isActive ? "bg-blue-50" : "bg-transparent"
                }`}
              >
                <Image
                  source={cat.image}
                  style={{ width: 30, height: 30 }}
                  resizeMode="contain"
                />
              </View>
              <Text
                className={`text-[10px] font-medium text-center ${
                  isActive ? "text-[#2D60FF] font-bold" : "text-gray-500"
                }`}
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
