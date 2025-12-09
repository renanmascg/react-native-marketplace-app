import { router } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";

export default function Home() {
  return (
    <View>
      <Text>Home</Text>
      <TouchableOpacity onPress={() => router.navigate('')}>
        <Text>Click me</Text>
      </TouchableOpacity>
    </View>
  );
}
