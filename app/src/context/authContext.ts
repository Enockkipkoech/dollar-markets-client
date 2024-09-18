import { createContext } from "react";
import { User } from "@/types/auth";
import { FiatWallet } from "@/types/payment";
export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
}
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export interface WalletContextType {
  wallet: FiatWallet | null;
}
export const WalletContext = createContext<WalletContextType | undefined>(
  undefined
);
