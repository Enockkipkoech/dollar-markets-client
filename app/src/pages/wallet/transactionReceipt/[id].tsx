import React from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { Box, Typography } from "@mui/material";
import { CRYPTO_TRANSACTIONS_QUERY } from "@/queries/crypto-txns";
import DefaultLayout from "@/components/layouts";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const TxnsDetails = () => {
  const router = useRouter();
  const { id } = router.query;

  console.log("id", id);

  const { data, loading, error } = useQuery(CRYPTO_TRANSACTIONS_QUERY, {
    variables: {
      where: { id: id },
    },
  });

  console.log("dataBYiD", data);

  if (loading) return <Typography>Loading transaction details...</Typography>;
  if (error) return <Typography>Error loading transaction details.</Typography>;

  const transaction = data?.cryptoTransactions[0];

  if (!transaction) return <Typography>Transaction not found.</Typography>;

  return (
    <DefaultLayout pageTitle="Transaction Details">
      <Box
        sx={{
          mb: "10px",
          mt: "10px",
          display: "flex",
        }}
      >
        <ArrowBackIcon
          sx={{
            color: "#D6FC3E",
            cursor: "pointer",
          }}
          onClick={() => router.back()}
        />
        <Typography
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: "DM Sans",
          }}
        >
          {" "}
          {`${transaction.type}`}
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
          {`${transaction.value} ${transaction.tokenSymbol}`}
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
            {`${new Date(
              parseInt(transaction.timeStamp) * 1000
            ).toLocaleString()}`}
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
              color:
                transaction.status === "completed"
                  ? "#00FF00"
                  : transaction.status === "pending"
                  ? "#FFFF00"
                  : transaction.status === "cancelled"
                  ? "#FF0000"
                  : "#FFFFFF",
            }}
          >
            {`${transaction.status}`}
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
            {`${transaction.from.slice(0, 5)}...${transaction.from.slice(-5)}`}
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
            {`${transaction.to.slice(0, 5)}...${transaction.to.slice(-5)}`}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          padding: "20px",
          background: "#18181C",
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          marginTop: "2rem",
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
            Network Fee
          </Typography>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              color: "#FFFFFF",
              fontWeight: 500,
              fontSize: "12px",
            }}
          >
            {`${transaction.gas}`}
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
            Ref NO.
          </Typography>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              color: "#FFFFFF",
              fontWeight: 500,
              fontSize: "12px",
            }}
          >
            {`${transaction.id.slice(0, 5)}...${transaction.id.slice(-5)}`}
          </Typography>
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default TxnsDetails;
