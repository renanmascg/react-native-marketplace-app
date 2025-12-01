import {
  RegisterHttpParams,
  RegisterHttpResponse,
} from "../interfaces/http/register";
import { marketplaceAPIClient } from "../api/marketplace";

export const register = async (userData: RegisterHttpParams) => {
  const { data } = await marketplaceAPIClient.post<RegisterHttpResponse>(
    "/auth/register",
    userData
  );

  return data;
};
