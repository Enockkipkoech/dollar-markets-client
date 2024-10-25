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
import { PUSH_PAY_CLAIM_MUTATION } from "@/queries/pushpay";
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
  const [senderPhone, setSenderPhone] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [receiverInvoiceId, setReceiverInvoiceId] = useState("");
  const [senderInvoiceId, setSenderInvoiceId] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [selectedToken, setSelectedToken] = useState<string>("");
  const [method, setMethod] = useState<string>("wallet");
  const [isClaiming, setIsClaiming] = useState(false);

  const methods = [
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ];

  const router = useRouter();
  const [PushPayClaim] = useMutation(PUSH_PAY_CLAIM_MUTATION);

  const { data: cryptoWallet } = useQuery(CRYPTO_WALLET);
  const { data: fiatWallet, refetch: refetchWallet } = useQuery(
    GET_FIAT_WALLET_QUERY,
    { skip: method !== "wallet" }
  );

  const formatClaimLinkParams = (url: string) => {
    try {
      const parsedUrl = new URL(url);
      const queryParams = new URLSearchParams(parsedUrl.search);

      const sender = queryParams.get("sender") || "";
      const receiver = queryParams.get("receiver") || "";
      const method = queryParams.get("method") || "wallet";
      const senderInvoiceId = queryParams.get("senderInvoiceId") || "";
      const receiverInvoiceId = queryParams.get("receiverInvoiceId") || "";

      // Update all required states based on the claim link
      setSenderPhone(sender.startsWith("254") ? sender : `254${sender}`);
      setReceiverPhone(
        receiver.startsWith("254") ? receiver : `254${receiver}`
      );
      setMethod(method);
      setSenderInvoiceId(senderInvoiceId);
      setReceiverInvoiceId(receiverInvoiceId);

      // If method is crypto, set tokens
      if (method === "crypto") {
        setSelectedToken(queryParams.get("token") || "");
      } else {
        setSelectedToken("USD");
      }

      setClaimLink(url);
    } catch (error) {
      console.error("Error parsing claim link: ", error);
      toast.error("Invalid claim link.");
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        formatClaimLinkParams(text);
      } else {
        toast.error("Clipboard is empty.");
      }
    } catch (error) {
      console.error("Failed to read clipboard contents: ", error);
      toast.error("Failed to read clipboard. Please try again.");
    }
  };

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

  const handleClaim = async () => {
    // Validate required fields
    if (
      !senderPhone ||
      !receiverPhone ||
      !senderInvoiceId ||
      !receiverInvoiceId
    ) {
      toast.error("Please ensure all required fields are filled.");
      return;
    }

    try {
      // Push the mutation with all fields
      setIsClaiming(true);
      const { data } = await PushPayClaim({
        variables: {
          data: {
            method,
            receiverPhone,
            senderPhone,
            senderInvoiceId,
            receiverInvoiceId,
            token: method === "wallet" ? null : selectedToken,
          },
        },
      });

      if (data?.pushPayClaim) {
        toast.success("Claim successful!");
        setIsClaiming(false); // Reset the submitting state
        onClose();
      }
    } catch (error) {
      console.error("Claim failed: ", error);
      toast.error("Claim failed. Please try again.");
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
              value={senderPhone}
              onChange={(phone) => setSenderPhone(phone)}
              placeholder="Enter sender's phone number"
            />

            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Receiver Phone Number
            </Typography>
            <PhoneNumber
              value={receiverPhone}
              onChange={(phone) => setReceiverPhone(phone)}
              placeholder="Enter receiver's phone number"
            />

            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Sender Invoice ID
            </Typography>
            <TextField
              placeholder="Sender Invoice ID"
              value={senderInvoiceId}
              onChange={(e) => setSenderInvoiceId(e.target.value)}
              sx={{
                backgroundColor: "#1E1E24",
                width: "100%",
                marginBottom: "18px",
              }}
            />

            <Typography variant="body2" sx={{ color: "#575B66" }}>
              Receiver Invoice ID
            </Typography>
            <TextField
              placeholder="Receiver Invoice ID"
              value={receiverInvoiceId}
              onChange={(e) => setReceiverInvoiceId(e.target.value)}
              sx={{
                backgroundColor: "#1E1E24",
                width: "100%",
                marginBottom: "18px",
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
            <Button
              variant="contained"
              onClick={handleClaim}
              disabled={isClaiming}
              sx={submitButtonStyle}
            >
              {isClaiming ? "Claiming..." : "Claim"}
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
