import React from "react";
import { CRYPTO_TRANSACTIONS_QUERY } from "@/queries/crypto-txns";
import { useQuery } from "@apollo/client";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/router";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import Image from "next/image";
import ReceiveIcon from "../../../public/receiveIcon.svg";
import SendIcon from "../../../public/sendIcon.svg";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";

const CryptoTxns = () => {
  const router = useRouter();

  const { loading: currentUserLoading, data: currentUserData } = useQuery(
    GET_CURRENT_USER_QUERY
  );

  const userId = currentUserData?.currentUser?.id || null;

  const { data, loading, error } = useQuery(CRYPTO_TRANSACTIONS_QUERY, {
    variables: {
      where: {
        userId: userId || null,
      },
    },
    skip: !userId,
  });

  const transactions = data?.cryptoTransactions || [];

  const handleTransactionClick = (hash: string) => {
    router.push(`wallet/transactionReceipt/${hash}`);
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
        <Box sx={{ display: "flex", justifyContent: "center", margin: "3rem 0" }}>
          <SkeletonLoader numberOfSkeletons={4} variant={"table"} />
        </Box>
      ) : error ? (
        <Box sx={{ display: "flex", justifyContent: "center", margin: "3rem 0" }}>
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
                  {`${new Date(
                    parseInt(transaction.timeStamp) * 1000
                  ).toLocaleDateString()}`}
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
                {`${transaction.value} ${transaction.tokenSymbol}`}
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
        <Typography>No transactions found.1234</Typography>
      )}
    </Box>
  );
};

export default CryptoTxns;
