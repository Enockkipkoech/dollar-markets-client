import {
  Box,
  Button,
  Drawer,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { CRYPTO_WALLET } from "@/queries/explore";
import { PUSH_PAY_PULL_MUTATION } from "@/queries/pushpay";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";
import FormTextInput from "@/components/inputComponents/textInput";
import PhoneNumber from "@/components/phoneNumber";
import AmountInput from "@/components/inputComponents/amountInput";
import EmailInput from "@/components/inputComponents/emailInput";
import TokenSelectInput from "@/components/inputComponents/tokenSelectInput";
import MethodInput from "@/components/inputComponents/methodInput";

interface PullTransferModalProps {
  open: boolean;
  onClose: () => void;
}

const PullTransferModal: React.FC<PullTransferModalProps> = ({
  open,
  onClose,
}) => {
  const { currency: selectedCurrency } = usePriceContext();
  const theme = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Enhanced state management
  const [isReleaseMode, setIsReleaseMode] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [token, setToken] = useState("");
  const [method, setMethod] = useState<string>("crypto");
  const [selectedToken, setSelectedToken] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [transactionDetails, setTransactionDetails] = useState({
    senderInvoiceId: "",
    receiverInvoiceId: "",
    senderPhone: "",
    receiverPhone: "",
  });

  const methods = [
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ];

  // Mutations and Queries
  const [payPull] = useMutation(PUSH_PAY_PULL_MUTATION);
  const { data: cryptoWallet } = useQuery(CRYPTO_WALLET);
  const { data: fiatWallet, refetch: refetchWallet } = useQuery(
    GET_FIAT_WALLET_QUERY,
    {
      skip: method !== "wallet",
    }
  );

  // Check for URL parameters on mount
  useEffect(() => {
    const isPullModal = searchParams.get("isPullModal") === "true";
    if (isPullModal) {
      const sender = searchParams.get("sender");
      const receiver = searchParams.get("receiver");
      const methodParam = searchParams.get("method");
      const senderInv = searchParams.get("senderInvoiceId");
      const receiverInv = searchParams.get("receiverInvoiceId");

      if (sender && receiver && methodParam && senderInv && receiverInv) {
        setTransactionDetails({
          senderInvoiceId: senderInv,
          receiverInvoiceId: receiverInv,
          senderPhone: sender,
          receiverPhone: receiver,
        });
        setMethod(methodParam);
        setPhone(sender);
        setIsReleaseMode(true);
        
        // Set a default description for release mode
        setDescription("Fund Release");
      }
    }
  }, [searchParams]);

  // Token management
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
  }, [method, cryptoWallet]);

  const [error, setError] = useState({
    name: false,
    phone: false,
    amount: false,
    email: false,
    token: false,
    description: false,
    method: false,
  });

  const handlePullRequest = async (opts: {
    amount: string;
    email: string;
    name?: string;
    phone: string;
    description: string;
    method: string;
    token?: string;
  }) => {
    try {
      setIsSubmitting(true);

      let mutationVariables = {
        data: {
          amount: opts.amount,
          currency: "KES",
          method: opts.method,
          token: opts.token,
        } as any,
      };

      // Add different variables based on mode
      if (isReleaseMode) {
        mutationVariables.data = {
          ...mutationVariables.data,
          senderInvoiceId: transactionDetails.senderInvoiceId,
          receiverInvoiceId: transactionDetails.receiverInvoiceId,
          phone: transactionDetails.senderPhone,
          receiverPhone: transactionDetails.receiverPhone,
          description: description || "Fund Release",
          isRelease: true,
        };
      } else {
        mutationVariables.data = {
          ...mutationVariables.data,
          email: opts.email,
          name: opts.name,
          phone: opts.phone,
          description: opts.description,
        };
      }

      console.log("Mutation variables:", mutationVariables); // For debugging

      const { data } = await payPull({
        variables: mutationVariables,
      });

      if (data?.payPull) {
        toast.success(
          isReleaseMode ? "Funds released successfully" : "Payment request sent successfully"
        );
        setIsSubmitting(false);
        onClose();
        
        // Refresh the page if in release mode
        if (isReleaseMode) {
          router.refresh();
        }
      }
    } catch (error: any) {
      console.error("Transaction error:", error); // For debugging
      toast.error(error?.message || "An error occurred");
      setIsSubmitting(false);
    }
  };

  const validateFields = () => {
    let hasError = false;
    
    // Different validation for release mode
    const fieldsToValidate = isReleaseMode 
      ? ["amount", "method"] 
      : ["name", "phone", "email", "description", "amount", "method", "token"];

    fieldsToValidate.forEach((field) => {
      if (!eval(field)) {
        setError((prev) => ({ ...prev, [field]: true }));
        hasError = true;
      } else {
        setError((prev) => ({ ...prev, [field]: false }));
      }
    });

    return !hasError;
  };

  const handleSubmit = () => {
    if (validateFields()) {
      handlePullRequest({
        amount: amount!,
        name,
        phone: isReleaseMode ? transactionDetails.senderPhone : phone,
        email,
        description,
        method: method!,
        token: token,
      });
    }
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
          {isReleaseMode && (
            <Typography
              variant="h6"
              sx={{
                color: "#FFFFFF",
                marginBottom: "16px",
                textAlign: "center",
                fontFamily: "DM Sans",
              }}
            >
              Release Funds
            </Typography>
          )}

          <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {!isReleaseMode && (
              <>
                <Box>
                  <FormTextInput
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    error={error.name}
                  />
                </Box>

                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "DM Sans",
                      fontWeight: 400,
                      color: "#575B66",
                      marginBottom: "8px",
                    }}
                  >
                    Phone Number
                  </Typography>
                  <Box sx={{ width: "100%" }}>
                    <PhoneNumber
                      value={phone}
                      onChange={(phone) => setPhone(phone)}
                      placeholder="Enter phone number"
                      disabled={isReleaseMode}
                    />
                  </Box>
                </Box>

                <Box>
                  <EmailInput
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    error={error.email}
                  />
                </Box>
              </>
            )}

            {isReleaseMode && (
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "DM Sans",
                    fontWeight: 400,
                    color: "#575B66",
                    marginBottom: "8px",
                  }}
                >
                  Transaction Details
                </Typography>
                <Box sx={{ color: "#FFFFFF", marginBottom: "8px" }}>
                  <Typography variant="body2">From: {transactionDetails.senderPhone}</Typography>
                  <Typography variant="body2">To: {transactionDetails.receiverPhone}</Typography>
                  <Typography variant="body2">Method: {method}</Typography>
                </Box>
              </Box>
            )}

            <Box>
              <AmountInput
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                error={error.amount}
                selectedCurrency={selectedCurrency}
                sx={{ background: "#1E1E24" }}
              />
            </Box>

            {!isReleaseMode && (
              <Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "DM Sans",
                    fontWeight: 400,
                    color: "#575B66",
                    marginBottom: "8px",
                  }}
                >
                  Description
                </Typography>
                <TextField
                  placeholder="Type here ..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  error={error.description}
                  sx={{
                    width: "100%",
                    background: "#1E1E24",
                    borderRadius: "3px",
                    "& .MuiInputBase-root": {
                      color: "#FFFFFF",
                      fontFamily: "DM Sans",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      color: "#575B66",
                    },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: error ? "#ff0000" : "#575B66",
                        border: "none",
                      },
                      "&:hover fieldset": {
                        borderColor: error ? "#ff0000" : "#888888",
                      },
                      "&.Mui-focused fieldset": {
                        border: "1px solid #D6FC3E",
                      },
                    },
                  }}
                />
              </Box>
            )}

            <MethodInput
              method={method}
              methods={methods}
              onMethodChange={(newMethod) => setMethod(newMethod)}
              error={error.method}
              disabled={isReleaseMode}
            />

            {method === "crypto" && !isReleaseMode && (
              <TokenSelectInput
                token={selectedToken}
                tokens={tokens}
                onTokenChange={(newToken) => {
                  setToken(newToken);
                  setSelectedToken(newToken);
                }}
                error={error.token}
                disabled={isReleaseMode}
              />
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
              disabled={isSubmitting}
              sx={{
                ...submitButtonStyle,
                background: isReleaseMode ? "#4CAF50" : "#D6FC3E",
                "&:hover": {
                  backgroundColor: isReleaseMode ? "#45a049" : "#b4d831",
                },
              }}
            >
              {isSubmitting
                ? "Processing..."
                : isReleaseMode
                ? "Release Funds"
                : "Submit"}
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
  color: "#000",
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

export default withAuth(PullTransferModal);