import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
  Drawer,
} from "@mui/material";
import { useMutation, useQuery } from "@apollo/client";
import { CRYPTO_WALLET } from "@/queries/explore";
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

const ClaimTransferModal: React.FC<ClaimTransferModalProps> = ({ open, onClose }) => {
  const theme = useTheme();
  const router = useRouter();
  const [claimLink, setClaimLink] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [senderInvoiceId, setSenderInvoiceId] = useState("");
  const [receiverInvoiceId, setReceiverInvoiceId] = useState("");
  const [method, setMethod] = useState<string>("wallet");
  const [selectedToken, setSelectedToken] = useState<string>("USD");

  const [tokens, setTokens] = useState<Array<any>>([]);
  const methods = [
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ];

  const [pushPayClaim] = useMutation(PAY_PUSH_MUTATION);
  const { data: cryptoWallet } = useQuery(CRYPTO_WALLET);
  const { data: fiatWallet, refetch: refetchWallet } = useQuery(GET_FIAT_WALLET_QUERY, {
    skip: method !== "wallet"
  });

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

  const formatClaimLinkParams = (url: string) => {
    try {
      const parsedUrl = new URL(url);
      const queryParams = new URLSearchParams(parsedUrl.search);
      
      setSenderPhone(queryParams.get("sender") || "");
      const receiver = queryParams.get("receiver") || "";
      setReceiverInvoiceId(receiver);
      setMethod(queryParams.get("method") || "wallet");
      setSenderInvoiceId(queryParams.get("senderInvoiceId") || "");
      
      // Set receiverPhone to the user's phone number (you may need to get this from context or user state)
      setReceiverPhone(""); // TODO: Set this to the current user's phone number
    } catch (error) {
      console.error("Invalid URL:", error);
      toast.error("Invalid claim link. Please try again.");
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setClaimLink(text);
      formatClaimLinkParams(text);
    } catch (error) {
      console.error("Failed to read clipboard contents: ", error);
      toast.error("Failed to paste. Please try again.");
    }
  };

  const handleClaim = async () => {
    if (!senderPhone || !receiverPhone || !senderInvoiceId || !receiverInvoiceId || !method) {
      toast.error("Please ensure all required fields are filled.");
      return;
    }

    try {
      const { data } = await pushPayClaim({
        variables: {
          data: {
            method,
            senderPhone,
            receiverPhone,
            senderInvoiceId,
            receiverInvoiceId,
          },
        },
      });

      if (data?.pushPayClaim?.message) {
        toast.success(data.pushPayClaim.message);
        onClose();
        // Redirect or update UI as needed
      }
    } catch (error) {
      console.error("Claim error:", error);
      toast.error("An error occurred while processing your claim.");
    }
  };

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: "16px 16px 0 0",
          width: "100%",
          maxHeight: "80vh",
          background: "#18181C",
          padding: 3,
          paddingBottom: "6rem",
          "@media (min-width: 600px)": {
            width: "396px",
            left: "50%",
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
              onChange={(e) => {
                setClaimLink(e.target.value);
                formatClaimLinkParams(e.target.value);
              }}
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
            value={senderPhone}
            onChange={(phone) => setSenderPhone(phone)}
            placeholder="Enter sender's phone number"
          />

          <Typography variant="body2" sx={{ color: "#575B66" }}>
            Sender Invoice Number
          </Typography>
          <TextField
            placeholder="Sender Invoice Number"
            value={senderInvoiceId}
            onChange={(e) => setSenderInvoiceId(e.target.value)}
            sx={{
              backgroundColor: "#1E1E24",
              width: "100%",
              "& .MuiInputBase-root": { color: "#FFFFFF" },
            }}
          />

          <Typography variant="body2" sx={{ color: "#575B66" }}>
            Receiver Invoice Number
          </Typography>
          <TextField
            placeholder="Receiver Invoice Number"
            value={receiverInvoiceId}
            onChange={(e) => setReceiverInvoiceId(e.target.value)}
            sx={{
              backgroundColor: "#1E1E24",
              width: "100%",
              "& .MuiInputBase-root": { color: "#FFFFFF" },
            }}
          />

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
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginTop: "1.5rem",
          }}
        >
          <Button onClick={handleClaim} sx={submitButtonStyle}>
            Claim
          </Button>
          <Button onClick={onClose} sx={cancelButtonStyle}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Drawer>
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