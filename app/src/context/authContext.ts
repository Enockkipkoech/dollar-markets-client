import { createContext } from "react";

interface User {
  email: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
}
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
