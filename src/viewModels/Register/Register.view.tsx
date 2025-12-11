import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import React, { FC } from "react";
import { useRegisterViewModel } from "./useRegister.viewModel";
import { AppInputController } from "../../shared/components/AppInputController";
import { AuthFormHeader } from "../../shared/components/AuthFormHeader";
import { router } from "expo-router";
import { KeyboardContainer } from "../../shared/components/KeyboardContainer";
import { AppButton } from "../../shared/components/AppButton";
import { Ionicons } from "@expo/vector-icons";

export const RegisterView: FC<ReturnType<typeof useRegisterViewModel>> = ({
  onSubmit,
  control,
  handleSelectAvatar,
}) => {
  return (
    <KeyboardContainer>
      <ScrollView className="flex-1 px-[40px]">
        <AuthFormHeader
          title="Crie sua conta"
          subtitle="Informe os seus dados pessoais e de acesso"
        />
        <TouchableOpacity onPress={handleSelectAvatar}>
          <Ionicons name="cloud-upload-outline" size={32} />
        </TouchableOpacity>

        <AppInputController
          label="NOME"
          leftIcon="person-outline"
          control={control}
          name="name"
          placeholder="Seu nome completo"
        />

        <AppInputController
          label="TELEFONE"
          leftIcon="call-outline"
          control={control}
          name="phone"
          placeholder="(00) 00000-0000"
        />

        <Text className="text-base mt-6 font-bold text-gray-500">Acesso</Text>

        <AppInputController
          label="E-MAIL"
          leftIcon="mail-outline"
          control={control}
          name="email"
          placeholder="mail@example.com"
        />

        <AppInputController
          label="SENHA"
          leftIcon="lock-closed-outline"
          control={control}
          name="password"
          placeholder="Sua senha"
          secureTextEntry
        />

        <AppInputController
          label="CONFIRMAR SENHA"
          leftIcon="lock-closed-outline"
          control={control}
          name="confirmPassword"
          placeholder="Confirme sua senha"
          secureTextEntry
        />

        <AppButton className="mt-6" onPress={onSubmit}>
          Registrar
        </AppButton>

        <View className="mt-16">
          <Text className="text-base text-gray-300 mb-6">
            Já tem uma conta?
          </Text>
          <AppButton variant="outlined" onPress={() => router.push("/login")}>
            LOGIN
          </AppButton>
        </View>
      </ScrollView>
    </KeyboardContainer>
  );
};
