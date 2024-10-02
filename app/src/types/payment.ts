import { ReactNode } from "react";

export interface Currency {
  id: string;
  name: string;
  code: string;
  createdAt: string; // Assuming createdAt is of type string, change as needed
  isActive: boolean;
  countryId: string;
}

export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
}

export interface Transaction {
  direction: ReactNode;
  tokenSymbol: string;
  phone: ReactNode; //sender
  createdAt: string | number | Date;
  receiverId: ReactNode;
  senderId: ReactNode;
  id: string;
  amount: number;
  invoiceNumber: string;
  status: string;
  updatedAt: string; // Assuming updatedAt is of type string, change as needed
  type: string;
  currency: Currency;
  fiat: {
    id: string;
    symbol: string;
    name: string;
  };
  user: User;
}

export interface FiatWallet {
  id: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    phoneVerified: boolean;
  };
  userId: string;
  fiat: {
    id: string;
    symbol: string;
    name: string;
  };
  fiatId: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}
