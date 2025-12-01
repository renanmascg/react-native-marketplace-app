import { View, Text } from "react-native";
import React, { FC } from "react";
import { useRegisterViewModel } from "./useRegister.viewModel";

export const RegisterView: FC<ReturnType<typeof useRegisterViewModel>> = ({
  setUserData,
  userData,
}) => {
  return (
    <View>
      <Text>Register.view</Text>
    </View>
  );
};
