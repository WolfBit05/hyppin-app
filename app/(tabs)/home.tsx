import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-xl font-bold">Home Screen Placeholder</Text>
      </View>
    </SafeAreaView>
  );
}
