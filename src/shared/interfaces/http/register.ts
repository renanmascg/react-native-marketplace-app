import { UserInterface } from "./user";

export interface RegisterHttpParams {
  name: string;
  email: string;
  phone: string;
  password: string;
  avatarUrl?: string;
}
