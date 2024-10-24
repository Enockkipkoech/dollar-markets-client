import React, { useState } from "react";
import { FIAT_TRANSACTION_QUERY } from "@/queries/payment";
import { useQuery } from "@apollo/client";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/router";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import Image from "next/image";
import ReceiveIcon from "../../../public/receiveIcon.svg";
import SendIcon from "../../../public/sendIcon.svg";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { Transaction } from "@/types";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { CountryInfo } from "@/utils/ip-info";

const DollarsTxns = () => {
  const router = useRouter();
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

  const { loading: currentUserLoading, data: currentUserData } = useQuery(
    GET_CURRENT_USER_QUERY
  );

  const userId = currentUserData?.currentUser?.id || null;

  const { data, loading, error } = useQuery(FIAT_TRANSACTION_QUERY, {
    variables: {
      orderBy: { createdAt: "desc" },
      take: 4,
    },
  });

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

  const transactions = data?.fiatTransactions || [];

  const handleTransactionClick = (transactions: Transaction) => {
    router.push({
      pathname: "/wallet/dollarTxns",
      query: { transaction: JSON.stringify(transactions) },
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        background: "#18181C",
        padding: "15px 10px",
        borderRadius: "8px",
      }}
    >
      {loading ? (
        <Box
          sx={{ display: "flex", justifyContent: "center", margin: "3rem 0" }}
        >
          <SkeletonLoader numberOfSkeletons={4} variant={"table"} />
        </Box>
      ) : error ? (
        <Box
          sx={{ display: "flex", justifyContent: "center", margin: "3rem 0" }}
        >
          <Typography color="error">Error loading transactions.</Typography>
        </Box>
      ) : transactions.length > 0 ? (
        transactions.map((transaction: any, index: number) => (
          <Box
            key={transaction.id || index}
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
            onClick={() => handleTransactionClick(transaction.hash)}
          >
            <Box sx={{ display: "flex", gap: "10px" }}>
              <Box
                sx={{
                  backgroundColor:
                    transaction.type === "Deposit" ? "#00D25B26" : "#FC424A26",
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
                  src={transaction.type === "Deposit" ? ReceiveIcon : SendIcon}
                  height={14}
                  width={14}
                  alt={
                    transaction.type === "Deposit"
                      ? "Receive Icon"
                      : "Send Icon"
                  }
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
                  {`${transaction.type}`}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "12px",
                    color: "#575B66",
                    fontWeight: "400",
                  }}
                >
                  {`${new Date(transaction.createdAt).toLocaleDateString()}`}
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "right",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  color: "#ffff",
                  fontWeight: "400",
                  textAlign: "right",
                }}
              >
                {`$ ${(transaction.amount / rateConverter).toFixed(2)} USD`}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  color:
                    transaction.status === "Completed"
                      ? "#00FF00"
                      : transaction.status === "Pending"
                      ? "#FFFF00"
                      : transaction.status === "Cancelled"
                      ? "#FF0000"
                      : "#FFFFFF",
                  fontWeight: "400",
                  textAlign: "right",
                }}
              >
                {`${transaction.status}`}
              </Typography>
            </Box>
          </Box>
        ))
      ) : (
        <Typography>No transactions found.</Typography>
      )}
    </Box>
  );
};

export default DollarsTxns;
