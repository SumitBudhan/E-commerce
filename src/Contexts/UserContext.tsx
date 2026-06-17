import { createContext } from "react";
import type { User } from "../Types/User";

export type UserContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  handleLogOut: ()=>void;
};

export const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  handleLogOut: ()=>{},
});
