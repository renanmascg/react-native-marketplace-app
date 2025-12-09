import { View, Text, TouchableOpacity } from "react-native";
import React, { FC } from "react";
import { useRegisterViewModel } from "./useRegister.viewModel";
import { AppInput } from "../../shared/components/AppInput";
import { AppInputController } from "../../shared/components/AppInputController";

export const RegisterView: FC<ReturnType<typeof useRegisterViewModel>> = ({
  onSubmit,
  control,
}) => {
  const [email, setEmail] = React.useState("");

  return (
    <View className="flex justify-center items-center flex-1">
      <AppInputController
        label="E-MAIL"
        leftIcon="mail-outline"
        control={control}
        name="email"
      />

      <TouchableOpacity onPress={onSubmit}>
        <Text>Registrar</Text>
      </TouchableOpacity>
    </View>
  );
};
