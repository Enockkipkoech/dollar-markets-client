import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
} from "@mui/material";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { Transaction } from "../../types/payment";
import { formattedNumber } from "@/utils";
import Image from "next/image";
import { usePriceContext } from "@/context/PriceContext";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/router";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { useQuery } from "@apollo/client";
import { CountryInfo } from "@/utils/ip-info";


interface TransactionsTableProps {
  isLoading: boolean;
  isError: boolean;
  transactions: Transaction[];
  rate?: number;
  symbol?: string;
  refetch?: () => void;
}

const TransactionsTable = ({
  isLoading: propIsLoading,
  isError,
  transactions,
}: TransactionsTableProps) => {
  const { currency: selectedCurrency } = usePriceContext();
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

  const { user } = useAuth();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(propIsLoading);

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: countrInfo?.info
          ? countrInfo?.country?.code?.toLocaleUpperCase()
          : "KES",
        value: "1",
      },
    },
  });
  const rateConverter = currencyRates?.currencyRate?.data?.value || 0;


  useEffect(() => {
    if (propIsLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [propIsLoading]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "#FFAB00";
      case "Completed": return "#00D25B";
      case "Failed": return "lightcoral";
      case "Cancelled": return "#FC424A";
      default: return "white";
    }
  };

  const getIconSrc = (status) => {
    switch (status.toLowerCase()) {
      case "deposit": return "/up.svg";
      case "withdrawal": return "/withdraw.svg";
      case "transfer": return "/snd.svg";
      default: return "/up.svg";
    }
  };

  const handleDetailsModalOpen = (transaction: Transaction) => {
    router.push({
      pathname: '/wallet/dollarTxns',
      query: { transaction: JSON.stringify(transaction) },
    });
  };


  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        background: "#18181C",
        borderRadius: "8px",
        width: "315px",
      }}
    >
      {isLoading ? (
        <Box
          sx={{ display: "flex", justifyContent: "center", margin: "3rem 0", border: "1px solid red", borderRadius: "10px" }}
        >
          <SkeletonLoader numberOfSkeletons={5} variant="table" />
        </Box>
      ) : isError ? (
        <Typography color="error" sx={{ textAlign: "center", margin: "3rem 0" }}>
          Error loading transactions.
        </Typography>
      ) : transactions.length === 0 ? (
        <Typography sx={{ textAlign: "center", margin: "3rem 0", color: "#FFFFFF" }}>
          No transactions found.
        </Typography>
      ) : (
        <>
          {transactions.slice(0, 4).map((transaction) => (
            <Box
              key={transaction.id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                background: "#1C1C21",
                padding: "13px",
                borderRadius: "10px",
                alignItems: "center",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
                },
              }}
              onClick={() => handleDetailsModalOpen(transaction)}
            >
              <Box sx={{ display: "flex", gap: "10px" }}>
                <Box
                  sx={{
                    backgroundColor:
                      transaction.direction === "incoming" ? "#00D25B26" : "#FC424A26",
                    borderRadius: "10px",
                    padding: "9px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "50px",
                    width: "50px",
                  }}
                >
                  <Image
                    src={getIconSrc(transaction.direction)}
                    height={14}
                    width={14}
                    alt={transaction.direction === "incoming" ? "Receive Icon" : "Send Icon"}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "14px",
                      color: "#FFFFFF",
                      fontWeight: "400",
                    }}
                  >
                    {transaction.direction}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "12px",
                      color: "#575B66",
                      fontWeight: "400",
                    }}
                  >
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: "5px", alignItems: "right" }}>
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "16px",
                    color: "#FFFFFF",
                    fontWeight: "400",
                    textAlign: "right",
                  }}
                >
                  {`$ ${(transaction.amount / rateConverter).toFixed(2)}`}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "12px",
                    color: getStatusColor(transaction.status),
                    fontWeight: "400",
                    textAlign: "right",
                  }}
                >
                  {transaction.status}
                </Typography>
              </Box>
            </Box>
          ))}

        </>
      )}
    </Box>
  );
};

export default TransactionsTable;