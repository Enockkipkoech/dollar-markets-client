import React from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { Box, IconButton, Typography } from "@mui/material";
import { CRYPTO_RECEIPT_QUERY } from "@/queries/crypto-txns";
import DefaultLayout from "@/components/layouts";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import toast from "react-hot-toast";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";

const truncateAddress = (address: string) => {
  return `${address.slice(0, 5)}...${address.slice(-5)}`;
};

const TxnsDetails = () => {
  const router = useRouter();
  const { hash } = router.query;

  const { data, loading, error } = useQuery(CRYPTO_RECEIPT_QUERY, {
    variables: {
      where: { hash: hash },
    },
  });

  const transaction = data?.cryptoTransaction;

  console.log("dollarsdata", data);

  const handleTxHashCopy = () => {
    if (transaction.hash.trim() !== "") {
      navigator.clipboard.writeText(transaction.hash);
      toast.success("Transaction Hash copied");
    }
  };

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
          {loading ? "Loading..." : `${transaction?.type ?? "Transaction"}`}
        </Typography>
      </Box>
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
          <Typography color="error">
            Error loading transaction details.
          </Typography>
        </Box>
      ) : !transaction ? (
        <Box
          sx={{ display: "flex", justifyContent: "center", margin: "3rem 0" }}
        >
          <Typography>Transaction not found.</Typography>
        </Box>
      ) : (
        <>
          <Box
            sx={{ display: "flex", margin: "3rem 0", justifyContent: "center" }}
          >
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
                    transaction.status === "Completed"
                      ? "#00FF00"
                      : transaction.status === "Pending"
                      ? "#FFFF00"
                      : transaction.status === "Cancelled"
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
                {truncateAddress(`${transaction.from}`)}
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
                {truncateAddress(`${transaction.to}`)}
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
                {`${transaction.fee}`}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  color: "#575B66",
                  fontWeight: 500,
                  fontSize: "12px",
                  fontFamily: "DM Sans",
                }}
              >
                Transaction Hash
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    color: "#FFFFFF",
                    fontWeight: 500,
                    fontSize: "12px",
                  }}
                >
                  {truncateAddress(`${transaction.hash}`)}
                </Typography>
                <IconButton onClick={handleTxHashCopy} sx={{ padding: 0 }}>
                  <ContentCopyIcon />
                </IconButton>
              </Box>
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
                Transaction ID
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  color: "#FFFFFF",
                  fontWeight: 500,
                  fontSize: "12px",
                }}
              >
                {truncateAddress(`${transaction.id}`)}
              </Typography>
            </Box>
          </Box>
        </>
      )}
    </DefaultLayout>
  );
};

export default TxnsDetails;
