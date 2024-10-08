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
  const [name, setName] = useState("");
  const [claimLink, setClaimLink] = useState("");
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [selectedToken, setSelectedToken] = useState<string>("");
  const router = useRouter();
  const [isDataReady, setIsDataReady] = useState(true);
  const [senderPhone, setSenderPhone] = useState("");
  const [senderInvoiceId, setSenderInvoiceId] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [receiverInvoiceId, setReceiverInvoiceId] = useState("");
  const [token, setToken] = useState("");
  const [method, setMethod] = useState<string>("crypto");
  const [methods, setMethods] = useState<
    Array<{ label: string; value: string }>
  >([
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ]);

  // Fetch and format the claim link query params
  const formatTheClaimLinkQueryParams = (url: string) => {
    const queryParams = new URLSearchParams(new URL(url).search);

    setSenderPhone(queryParams.get("sender") || "");
    setReceiverPhone(queryParams.get("receiver") || "");
    setSenderInvoiceId(queryParams.get("senderInvoiceId") || "");
    setReceiverInvoiceId(queryParams.get("receiverInvoiceId") || "");
    setToken(queryParams.get("token") || "");
    setMethod(queryParams.get("method") || "crypto");
  };

  // Fetch crypto and fiat wallets
  const { data: cryptoWallet } = useQuery(CRYPTO_WALLET);
  const { data: fiatWallet, refetch: refetchWallet } = useQuery(
    GET_FIAT_WALLET_QUERY,
    { skip: method !== "wallet" }
  );

  useEffect(() => {
    if (method === "crypto" && cryptoWallet) {
      setTokens(cryptoWallet.myCryptoWallet);
      const defaultToken = cryptoWallet.myCryptoWallet.find(
        (crypto) => crypto.symbol === "USDT"
      );
      setToken(defaultToken?.address || "");
      setSelectedToken(defaultToken?.address || "");
    } else if (method === "wallet") {
      refetchWallet();
      setTokens([{ symbol: "USD", address: "USD" }]);
      setToken("USD");
      setSelectedToken("USD");
    }
  }, [method, cryptoWallet, fiatWallet]);

  // Handle submitting payment details
  const handlePush = async (opts: {
    amount: string;
    email: string;
    name?: string;
    phone: string;
    method: string;
    token?: string;
  }) => {
    try {
      const { data } = await payPush({
        variables: {
          data: {
            amount: opts.amount,
            email: opts.email,
            name: opts.name,
            phone: opts.phone,
            method: opts.method,
            token: opts.token,
          },
        },
      });
      if (data?.payPush) {
        toast.success("Payment link generated successfully");
        const query = new URLSearchParams({
          email: data.payPush.email,
          link: data.payPush.link,
          message: data.payPush.message,
          token: data.payPush.token,
        });
        router.push(`/transfer2/push/details?${query.toString()}`);
      }
    } catch (error) {
      toast.error("An error occurred while processing your request");
    }
  };

  const [payPush] = useMutation(PAY_PUSH_MUTATION);
  const [error, setError] = useState({
    name: false,
    phoneNumber: false,
    amount: false,
    email: false,
    token: false,
    method: false,
  });

  const handleSubmit = () => {
    let hasError = false;
    const fields = ["name", "phoneNumber", "amount", "token", "method"];

    fields.forEach((field) => {
      if (!eval(field)) {
        setError((prev) => ({ ...prev, [field]: true }));
        hasError = true;
      } else {
        setError((prev) => ({ ...prev, [field]: false }));
      }
    });

    if (!hasError) {
      handlePush({
        amount,
        name,
        phone: phoneNumber,
        email,
        token,
        method,
      });
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setClaimLink(text);
      formatTheClaimLinkQueryParams(text);
    } catch (error) {
      console.error("Failed to read clipboard contents: ", error);
    }
  };

  const handleMethodChange = (newMethod: string) => {
    setMethod(newMethod);
    setToken("");
    setSelectedToken("");
  };

  const handleTokenChange = (newToken: string) => {
    setToken(newToken);
    setSelectedToken(newToken);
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
            <Box sx={{ display: "flex", flexDirection: "column", width: "100%" }}>
              <Typography
                variant="body2"
                sx={{
                  color: "#575B66",
                  marginBottom: "2px",
                  paddingBottom: "3px",
                }}
              >
                Enter Claim Link
              </Typography>
              <Box sx={{ display: "flex", width: "100%" }}>
                <TextField
                  placeholder="Claim Link"
                  value={claimLink}
                  onChange={(e) => formatTheClaimLinkQueryParams(e.target.value)}
                  error={error.name}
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
                  sx={{
                    backgroundColor: "#1E1E24",
                    color: "#D6FC3E",
                  }}
                >
                  PASTE
                </Button>
              </Box>
            </Box>

            {isDataReady && (
              <Box>
                <Typography variant="body2" sx={{ color: "#575B66" }}>
                  Sender Phone Number
                </Typography>
                <PhoneNumber
                  value={phoneNumber}
                  onChange={(phone) => setPhoneNumber(phone)}
                  placeholder="Enter your phone number"
                />
                <Typography variant="body2" sx={{ color: "#575B66" }}>
                  Sender Invoice Number
                </Typography>
                <TextField
                  placeholder="Invoice Number"
                  value={senderInvoiceId}
                  disabled
                  sx={{
                    backgroundColor: "#1E1E24",
                    width: "100%",
                    marginBottom: "18px",
                  }}
                />
                <MethodInput
                  method={method}
                  methods={methods}
                  onMethodChange={handleMethodChange}
                  error={error.method}
                />
                {method === "crypto" && (
                  <TokenSelectInput
                    token={selectedToken}
                    tokens={tokens}
                    onTokenChange={handleTokenChange}
                    error={error.token}
                  />
                )}
              </Box>
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              gap: "12px",
              marginTop: "1.5rem",
            }}
          >
            <Button
              variant="contained"
              onClick={handleSubmit}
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