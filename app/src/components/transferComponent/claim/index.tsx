import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
  Drawer,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useMutation, useQuery } from "@apollo/client";
import { PAY_PUSH_MUTATION } from "@/queries/pushpay";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import withAuth from "@/wraps/withAuth";
import TokenSelectInput from "@/components/inputComponents/tokenSelectInput";
import PhoneNumber from "@/components/phoneNumber";
import MethodInput from "@/components/inputComponents/methodInput";

interface ClaimTransferModalProps {
  open: boolean;
  onClose: () => void;
}

const ClaimTransferModal: React.FC<ClaimTransferModalProps> = ({
  open,
  onClose,
}) => {
  const theme = useTheme();
  const [claimLink, setClaimLink] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  // const [invoiceId, setInvoiceId] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [selectedToken, setSelectedToken] = useState<string>("");
  const [method, setMethod] = useState<string>("crypto");
  const [amount, setAmount] = useState(""); // Track amount if needed
  const [email, setEmail] = useState(""); // Email can be added if necessary
  const [methods, setMethods] = useState([
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ]);

  const router = useRouter();
  const [payPush] = useMutation(PAY_PUSH_MUTATION);

  // Query for crypto and fiat wallets
  const { data: cryptoWallet } = useQuery(CRYPTO_WALLET);
  const { data: fiatWallet, refetch: refetchWallet } = useQuery(
    GET_FIAT_WALLET_QUERY,
    { skip: method !== "wallet" }
  );

  // Format the claim link and auto-fill the form fields
  const formatClaimLinkParams = (url: string) => {
    const queryParams = new URLSearchParams(new URL(url).search);
    setPhoneNumber(queryParams.get("sender") || "");
    // setInvoiceId(queryParams.get("receiver")?.split("-")[1] || "");
    setMethod(queryParams.get("method") || "crypto");

    // Update token based on method
    if (queryParams.get("method") === "crypto") {
      setSelectedToken(queryParams.get("token") || "");
    } else {
      setSelectedToken("USD");
    }
  };

  // Handle pasting the link and auto-filling the data
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setClaimLink(text);
      formatClaimLinkParams(text);
    } catch (error) {
      console.error("Failed to read clipboard contents: ", error);
    }
  };

  // Fetch and set tokens based on method
  useEffect(() => {
    if (method === "crypto" && cryptoWallet) {
      setTokens(cryptoWallet.myCryptoWallet);
      const defaultToken = cryptoWallet.myCryptoWallet.find(
        (crypto) => crypto.symbol === "USDT"
      );
      setSelectedToken(defaultToken?.address || "");
    } else if (method === "wallet") {
      refetchWallet();
      setTokens([{ symbol: "USD", address: "USD" }]);
      setSelectedToken("USD");
    }
  }, [method, cryptoWallet, fiatWallet]);

  // Handle form submission for claiming payment
  const handleClaim = async () => {
    // Ensure required fields are filled
    if (!phoneNumber || !selectedToken || !amount) {
      toast.error("Please ensure all required fields are filled.");
      return;
    }

    try {
      // Call the GraphQL mutation, omitting `invoiceId` since it’s not required
      const { data } = await payPush({
        variables: {
          data: {
            phone: phoneNumber, // The sender's phone number
            method, // The payment method (e.g., "wallet" or "crypto")
            token: selectedToken, // Token for crypto or USD for fiat
            amount, // The amount to be claimed
            email, // Optional email field, can be left empty
          },
        },
      });

      // Handle the success scenario
      if (data?.pushPayClaim) {
        toast.success("Claim successful!");

        // Redirect the user to the payment details page
        router.push(
          `/transfer2/push/details?link=${data.pushPayClaim.message}`
        );
      }
    } catch (error) {
      // Display error message in case of failure
      toast.error("An error occurred while processing your claim.");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Drawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            borderRadius: "16px 16px 0 0",
            width: "100vw",
            maxHeight: "80vh",
            background: "#18181C",
            padding: 3,
            paddingBottom: "6rem",
            "@media (min-width: 600px)": {
              width: "396px",
              left: "40%",
              transform: "translateX(-50%)",
            },
          },
        }}
      >
        <Box sx={{ width: "100%", height: "100%" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Enter Claim Link
            </Typography>
            <Box sx={{ display: "flex", width: "100%" }}>
              <TextField
                placeholder="Claim Link"
                value={claimLink}
                onChange={(e) => formatClaimLinkParams(e.target.value)}
                sx={{
                  backgroundColor: "#1E1E24",
                  "& .MuiInputBase-root": { color: "#FFFFFF" },
                  flexGrow: 1,
                  marginRight: "8px",
                }}
              />
              <Button
                onClick={handlePaste}
                variant="contained"
                sx={{ backgroundColor: "#1E1E24", color: "#D6FC3E" }}
              >
                PASTE
              </Button>
            </Box>

            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Sender Phone Number
            </Typography>
            <PhoneNumber
              value={phoneNumber}
              onChange={(phone) => setPhoneNumber(phone)}
              placeholder="Enter sender's phone number"
            />

            {/* <Typography variant="body2" sx={{ color: "#575B66" }}>
              Sender Invoice Number
            </Typography>
            <TextField
              placeholder="Invoice Number"
              value={invoiceId}
              disabled
              sx={{
                backgroundColor: "#1E1E24",
                width: "100%",
                marginBottom: "18px",
              }}
            /> */}

            <MethodInput
              method={method}
              methods={methods}
              onMethodChange={setMethod}
            />

            {method === "crypto" && (
              <TokenSelectInput
                token={selectedToken}
                tokens={tokens}
                onTokenChange={setSelectedToken}
              />
            )}
            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Enter Amount
            </Typography>
            <TextField
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              sx={{
                backgroundColor: "#1E1E24",
                width: "100%",
                marginBottom: "18px",
              }}
            />

            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Enter Email 
            </Typography>
            <TextField
              placeholder="Enter Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                backgroundColor: "#1E1E24",
                width: "100%",
                marginBottom: "18px",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginTop: "1.5rem",
            }}
          >
            <Button
              variant="contained"
              onClick={handleClaim}
              sx={submitButtonStyle}
            >
              Claim
            </Button>
            <Button variant="outlined" onClick={onClose} sx={cancelButtonStyle}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
};

const submitButtonStyle = {
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "14px",
  textTransform: "none",
  height: "50px",
  width: "100%",
  borderRadius: "8px",
  background: "#D6FC3E",
  color: "#000",
  "&:hover": {
    backgroundColor: "#b4d831",
  },
};

const cancelButtonStyle = {
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "14px",
  textTransform: "none",
  width: "100%",
  borderRadius: "8px",
  color: "#575B66",
  borderColor: "#1018280D",
};

export default withAuth(ClaimTransferModal);
