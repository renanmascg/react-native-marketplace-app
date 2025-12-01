import { UserInterface } from "./user";

export interface RegisterHttpParams {
  name: string;
  email: string;
  phone: string;
  password: string;
  avatarUrl?: string;
}

export interface RegisterHttpResponse {
  token: string;
  refreshToken: string;
  user: UserInterface;
}
