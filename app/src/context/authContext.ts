import { createContext } from "react";
import { User } from "@/types/auth";
export interface AuthContextType {
  user: User | null;
}
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
