import * as yup from "yup";

export const loginScheme = yup.object({
  email: yup.string().email("E-mail inválido").required("E-mail é obrigatório"),
  password: yup
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres")
    .required("Senha é obrigatória"),
});

export type LoginFormData = yup.InferType<typeof loginScheme>;
