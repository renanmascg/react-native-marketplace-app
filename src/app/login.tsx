import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Login() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className=""> Login page </Text>
      <TouchableOpacity onPress={() => router.push("/register")}>
        <Text>Go to Register</Text>
      </TouchableOpacity>
    </View>
  );
}
