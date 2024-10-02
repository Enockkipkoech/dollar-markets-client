import React from "react";
import { Box, Typography, IconButton, useTheme, Backdrop } from "@mui/material";
import { useRouter } from "next/router";
import CloseIcon from "@mui/icons-material/Close";
import { usePriceContext } from "@/context/PriceContext";
import { Transaction } from "../../types/payment";


const DollarTxns = () => {
  const { query } = useRouter();
  const transaction: Transaction = query.transaction ? JSON.parse(query.transaction as string) : null;
  const { convertPrice } = usePriceContext();
  const theme = useTheme();
  const router = useRouter();

  if (!transaction) return null;

  // date formatter
  const formatDateToDay = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    };
    return date.toLocaleDateString('en-US', options);
  };

  // status color
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "#00FF00";
      case "pending":
        return "#FFFF00";
      case "cancelled":
        return "#FF0000";
      default:
        return "#FFFFFF";
    }
  };

  const displayAmount = () => {
    const amount = transaction.amount;
    const fromCurrency = transaction.fiat?.symbol || "KES";
    const toCurrency = "USD";
    const convertedAmount = convertPrice ? convertPrice(amount, fromCurrency, toCurrency) : amount;
    return `${convertedAmount.toFixed(2)} USD`;
  };

  return (
    <Backdrop open={true} onClick={() => router.back()} sx={{ zIndex: theme.zIndex.drawer + 1 }}>
      <Box
        onClick={(e) => e.stopPropagation()} // Prevent click event from propagating to the Backdrop
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 320,
          height: "90vh", // Adjust height to fit almost the entire screen
          maxHeight: "90vh", // to ensure it doesn't exceed the viewport height
          bgcolor: "#18181C",
          borderRadius: "8px",
          boxShadow: 24,
          p: 1,
        }}
      >
        <Box sx={{ mb: "10px", mt: "0px", display: "flex" }}>
          <IconButton
            sx={{ color: "#D6FC3E", cursor: "pointer" }}
            onClick={() => router.back()}
          />
          <Typography
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: "DM Sans",
              marginTop: "1rem",
            }}
          >
            {transaction?.type}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", margin: "3rem 0", justifyContent: "center" }}>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              color: "#FFFFFF",
              fontSize: "30px",
              fontWeight: 400,
            }}
          >
            {displayAmount()}
          </Typography>
        </Box>

        <Box
          sx={{
            padding: "20px",
            background: "#18181C",
            borderRadius: "10px",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ color: "#575B66", fontWeight: 500, fontSize: "12px", fontFamily: "DM Sans" }}>
              Date
            </Typography>
            <Typography sx={{ fontFamily: "DM Sans", color: "#FFFFFF", fontWeight: 500, fontSize: "12px" }}>
              {formatDateToDay(transaction?.createdAt.toString())}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ color: "#575B66", fontWeight: 500, fontSize: "12px", fontFamily: "DM Sans" }}>
              Status
            </Typography>
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 500,
                fontSize: "12px",
                color: getStatusColor(transaction.status),
              }}
            >
              {transaction.status}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ color: "#575B66", fontWeight: 500, fontSize: "12px", fontFamily: "DM Sans" }}>
              Sender
            </Typography>
            <Typography sx={{ fontFamily: "DM Sans", color: "#FFFFFF", fontWeight: 500, fontSize: "12px" }}>
              {transaction.phone}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography sx={{ color: "#575B66", fontWeight: 500, fontSize: "12px", fontFamily: "DM Sans" }}>
              Recipient
            </Typography>
            <Typography sx={{ fontFamily: "DM Sans", color: "#FFFFFF", fontWeight: 500, fontSize: "12px" }}>
              {transaction.phone}
            </Typography>
          </Box>
        </Box>

        <IconButton
          onClick={() => router.back()}
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            color: "#575B66",
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
    </Backdrop>
  );
};

export default DollarTxns;