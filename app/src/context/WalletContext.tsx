import { useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import LoadingOverlay from "@/components/Loading/LoadingOverlay";
import { WalletContext } from "./authContext";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { FiatWallet } from "@/types/payment";

export const WalletProvider = ({ children }) => {
  const [wallet, setWallet] = useState<FiatWallet | null>(null);
  const router = useRouter();

  const {
    loading: walletLoading,
    data,
    refetch,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  useEffect(() => {
    if (data) {
      console.log("Wallet Info: ", data?.fiatWallet);
      setWallet(data.fiatWallet);
    } else {
      setWallet(null);
    }
  }, [data, router]);

  return walletLoading ? (
    <LoadingOverlay />
  ) : (
    <WalletContext.Provider value={{ wallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within an WalletProvider");
  }

  return context;
};
