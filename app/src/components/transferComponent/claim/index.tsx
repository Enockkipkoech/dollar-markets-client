import React, { useEffect, useState } from "react";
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
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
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
  const router = useRouter();

  const [claimLink, setClaimLink] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [selectedToken, setSelectedToken] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("crypto");

  const [tokens, setTokens] = useState<Array<any>>([]);
  const methods = [
    { label: "Crypto", value: "crypto" },
    { label: "Wallet", value: "wallet" },
  ];

  const [payPush] = useMutation(PAY_PUSH_MUTATION);
  const { data: wallet } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    if (wallet) {
      setTokens(wallet.myCryptoWallet);
    }
  }, [wallet]);

  useEffect(() => {
    // Parse the URL parameters when the component mounts
    const urlParams = new URLSearchParams(window.location.search);
    const link = urlParams.get("link");
    if (link) {
      setClaimLink(link);
      parseClaimLink(link);
    }
  }, []);

  const parseClaimLink = (link: string) => {
    try {
      const url = new URL(link);
      const params = new URLSearchParams(url.search);

      setReceiverPhone(params.get("receiver") || "");
      setInvoiceNumber(params.get("senderInvoiceId") || "");
      setSelectedToken(params.get("token") || "");
      setSelectedMethod(params.get("method") || "crypto");
    } catch (error) {
      console.error("Failed to parse claim link:", error);
      toast.error("Invalid claim link");
    }
  };

  const handleClaim = async () => {
    try {
      const { data } = await payPush({
        variables: {
          data: {
            claimLink,
            receiverPhone,
            invoiceNumber,
            token: selectedToken,
            method: selectedMethod,
          },
        },
      });

      if (data?.payPush) {
        toast.success("Claim successful");
        onClose();
        // Redirect or update UI as needed
      }
    } catch (error) {
      console.error("Claim error:", error);
      toast.error("Failed to process claim");
    }
  };

  const handleTokenChange = (token: string) => {
    setSelectedToken(token);
  };

  const handleMethodChange = (method: string) => {
    setSelectedMethod(method);
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Drawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            borderRadius: "16px 16px 0 0",
            width: "100vw",
            maxHeight: "80vh",
            height: "auto",
            background: "#18181C",
            boxShadow: theme.shadows[5],
            overflowY: "auto",
            padding: 3,
            paddingBottom: "6rem",
            "@media (min-width: 600px)": {
              width: "396px",
              left: "40%",
              transform: "translateX(-50%)",
            },
            "@media (max-width: 599px)": {
              width: "100vw",
              left: "0",
              transform: "none",
            },
          },
        }}
      >
        <Box sx={{ width: "100%", height: "100%" }}>
          <Typography variant="h6" sx={{ mb: 2, color: "#FFFFFF" }}>
            Claim Transfer
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ color: "#575B66", mb: 1 }}>
              Claim Link
            </Typography>
            <TextField
              fullWidth
              value={claimLink}

              sx={{
                backgroundColor: "#1E1E24",
                "& .MuiInputBase-input": { color: "#FFFFFF" },
              }}
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ color: "#575B66", mb: 1 }}>
              Receiver's Phone Number
            </Typography>
            <PhoneNumber
              value={receiverPhone}
              onChange={() => {}} // Disabled, so no onChange needed
              placeholder="Receiver's phone number"
              disabled
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ color: "#575B66", mb: 1 }}>
              Invoice Number
            </Typography>
            <TextField
              fullWidth
              value={invoiceNumber}
              disabled
              sx={{
                backgroundColor: "#1E1E24",
                "& .MuiInputBase-input": { color: "#FFFFFF" },
              }}
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <TokenSelectInput
              token={selectedToken}
              tokens={tokens}
              onTokenChange={handleTokenChange}
              error={false}
              disabled
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <MethodInput
              method={selectedMethod}
              methods={methods}
              onMethodChange={handleMethodChange}
              error={false}
              disabled
            />
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleClaim}
              sx={{
                backgroundColor: "#D6FC3E",
                color: "#000000",
                "&:hover": { backgroundColor: "#b4d831" },
              }}
            >
              Claim
            </Button>
          </Box>

          <Box sx={{ mt: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={onClose}
              sx={{
                color: "#575B66",
                borderColor: "#1018280D",
              }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
};

export default withAuth(ClaimTransferModal);