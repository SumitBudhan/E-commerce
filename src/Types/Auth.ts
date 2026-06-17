import type { UserContextType } from "../Contexts/UserContext";

export type loginValuesType = {
  email: string;
  password: string;
};

export type signUpValueType = {
  firstName: string;
  userName: string;
  passWord: string;
  confirmPassword: string;
  email: string;
};

export type forgorValuesType = {
  email: string;
};

export type formType = {
  user: UserContextType["user"];
  setUser: UserContextType["setUser"];
};