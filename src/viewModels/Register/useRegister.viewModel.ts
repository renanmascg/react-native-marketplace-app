import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { RegisterFormData, registerScheme } from "./register.scheme";
import { useRegisterMutation } from "../../shared/queries/auth/use-register.mutation";
import { useUserStore } from "../../shared/store/user-store";
import { useAppModal } from "../../shared/hooks/useAppModal";

export const useRegisterViewModel = () => {
  const userRegisterMutation = useRegisterMutation();

  const { setSession, user } = useUserStore();

  const modals = useAppModal();

  const handleSelectAvatar = () => {
    modals.showSelection({
      title: "Selecione foto",
      message: "Escolha uma opção:",
      options: [
        {
          text: "Galeria",
          icon: "images",
          variant: "primary",
          onPress: () => {
            alert("Selecionar da GALERIA");
          },
        },
        {
          text: "Câmera",
          icon: "camera",
          variant: "primary",
          onPress: () => {
            alert("Selecionar da CÂMERA");
          },
        },
      ],
    });
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerScheme),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (userData) => {
    const { confirmPassword, ...registerData } = userData;

    const mutationResponse = await userRegisterMutation.mutateAsync(
      registerData
    );

    setSession({
      user: mutationResponse.user,
      token: mutationResponse.token,
      refreshToken: mutationResponse.refreshToken,
    });

    console.log(user);
  });

  return {
    errors,
    control,
    onSubmit,
    handleSelectAvatar,
  };
};
