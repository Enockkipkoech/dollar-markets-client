import React from "react";
import { Box, Typography, IconButton, useTheme, Backdrop } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"; // Replace with ChevronLeft if needed
import { useRouter } from "next/router";
import ReceiveIcon from "../../../public/receiveIcon.svg";
import SendIcon from "../../../public/sendIcon.svg";
import CloseIcon from "@mui/icons-material/Close";
import { usePriceContext } from "@/context/PriceContext";
import { Transaction } from "../types/payment";

import DefaultLayout from "@/components/layouts";

const DollarTxns = () => {
  const { query } = useRouter();
  const transaction: Transaction = query.transaction
    ? JSON.parse(query.transaction as string)
    : null;
  const { convertPrice } = usePriceContext();
  const theme = useTheme();
  // const router = useRouter();
  console.log("txdata", transaction);

  // if (!transaction) return null;

  // date formatteruserId FIAT_TRANSACTION_QUERY
  const formatDateToDay = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    };
    return date.toLocaleDateString("en-US", options);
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
    const convertedAmount = convertPrice ? convertPrice(amount, "KES") : amount; // convert ksh to USD
    return `${convertedAmount.toFixed(2)} USD`;
  };

  //git check

  return (
    <DefaultLayout pageTitle="Transaction Details">
      <Box
        sx={{
          mb: "10px",
          mt: "10px",
          display: "flex",
        }}
      >
        <Typography
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: "DM Sans",
          }}
        >
          {transaction?.direction} {/* to show whether incoming or outgoing*/}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", margin: "3rem 0", justifyContent: "center" }}>
        <Typography
          sx={{
            fontFamily: "DM Sans",
            color: "#FFF",
            fontSize: "40px",
            fontWeight: 400,
            fontstyle: "normal",
            lineHeight: "normal",
          }}
        >
          {displayAmount()} {/* to show the amount i've send or i hv received*/}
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
          <Typography
            sx={{
              color: "#575B66",
              fontWeight: 500,
              fontSize: "12px",
              fontFamily: "DM Sans",
            }}
          >
            Date
          </Typography>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              color: "#FFFFFF",
              fontWeight: 500,
              fontSize: "12px",
            }}
          >
            {formatDateToDay(transaction?.createdAt.toString())}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            sx={{
              color: "#575B66",
              fontWeight: 500,
              fontSize: "12px",
              fontFamily: "DM Sans",
            }}
          >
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

        {/* start of txns logic*/}

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            sx={{
              color: "#575B66",
              fontWeight: 500,
              fontSize: "12px",
              fontFamily: "DM Sans",
            }}
          >
            Sender
          </Typography>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              color: "#FFFFFF",
              fontWeight: 500,
              fontSize: "12px",
            }}
          >
            {transaction.direction &&
            String(transaction.direction).toLowerCase() === "incoming"
              ? transaction.phone
              : transaction.user?.phone}{" "}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            sx={{
              color: "#575B66",
              fontWeight: 500,
              fontSize: "12px",
              fontFamily: "DM Sans",
            }}
          >
            Recipient
          </Typography>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              color: "#FFFFFF",
              fontWeight: 500,
              fontSize: "12px",
            }}
          >
            {transaction.direction &&
            String(transaction.direction).toLowerCase() === "outgoing"
              ? transaction.phone
              : transaction.user?.phone}
          </Typography>
        </Box>

        {/* Check for outgoing transaction and display recipient */}

        {/* end of txns logic*/}

        {/* end of sender and recipient*/}
      </Box>

      {/* <IconButton
          onClick={() => router.back()}
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            color: "#575B66",
          }}
        >
          <CloseIcon />
        </IconButton> */}

      {/* </Box> */}
    </DefaultLayout>
  );
};

export default DollarTxns;
