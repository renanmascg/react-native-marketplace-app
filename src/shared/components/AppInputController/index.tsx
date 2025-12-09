import { View, Text } from "react-native";
import React from "react";
import {
  Controller,
  FieldValues,
  Control,
  Path,
  FieldErrors,
} from "react-hook-form";
import { AppInput, AppInputProps } from "../AppInput";

interface AppInputControllerProps<T extends FieldValues>
  extends Omit<AppInputProps, "value" | "onChangeText" | "error"> {
  control: Control<T>;
  name: Path<T>;
  errors?: FieldErrors<T>;
}

export const AppInputController = <T extends FieldValues>({
  name,
  control,
  errors,
  ...rest
}: AppInputControllerProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onBlur, onChange, value },
        fieldState: { error },
        formState: { isSubmitting },
      }) => (
        <AppInput
          onChangeText={onChange}
          onBlur={onBlur}
          value={value}
          error={error?.message}
          isDisabled={isSubmitting || rest.isDisabled}
          {...rest}
        />
      )}
    />
  );
};
