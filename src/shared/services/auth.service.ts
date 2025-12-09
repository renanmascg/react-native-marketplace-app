import { RegisterHttpParams } from "../interfaces/http/register";
import { marketplaceAPIClient } from "../api/marketplace";
import { AuthResponse } from "../interfaces/http/auth-response";
import { LoginHttpParams } from "../interfaces/http/login";

export const register = async (userData: RegisterHttpParams) => {
  const { data } = await marketplaceAPIClient.post<AuthResponse>(
    "/auth/register",
    userData
  );

  return data;
};

export const login = async (userData: LoginHttpParams) => {
  const { data } = await marketplaceAPIClient.post<AuthResponse>(
    "/auth/login",
    userData
  );

  return data;
};
