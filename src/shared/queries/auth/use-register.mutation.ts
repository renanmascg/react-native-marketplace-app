import { useMutation } from "@tanstack/react-query";
import * as authService from "../../services/auth.service";
import { RegisterHttpParams } from "../../interfaces/http/register";

export const useRegisterMutationKey = () => {
  const mutation = useMutation({
    mutationFn: (userData: RegisterHttpParams) =>
      authService.register(userData),
    onSuccess: (data) => {
      console.log();
    },
    onError: (error) => {
      console.log(error);
    },
  });

  return mutation;
};
