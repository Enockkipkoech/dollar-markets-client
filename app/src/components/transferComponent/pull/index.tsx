import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Drawer,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useMutation, useQuery } from "@apollo/client";
import { CRYPTO_WALLET } from "@/queries/explore";
import { PUSH_PAY_PULL_MUTATION, PUSH_PAY_CLAIM_MUTATION } from "@/queries/pushpay";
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

// Add the PUSH_PAY_CLAIM_MUTATION
// const PUSH_PAY_CLAIM_MUTATION = gql`
//   mutation PushPayClaim($data: PushPayClaimWhereInput!) {
//     pushPayClaim(data: $data) {
//       message
//     }
//   }
// `;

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

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [token, setToken] = useState("");
  const [method, setMethod] = useState<string>("Crypto");
  const [selectedToken, setSelectedToken] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReleaseMode, setIsReleaseMode] = useState(false);
  const [senderInvoiceId, setSenderInvoiceId] = useState("");
  const [receiverInvoiceId, setReceiverInvoiceId] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [senderPhone, setSenderPhone] = useState("");


  const [methods] = useState<Array<{ label: string; value: string }>>([
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ]);

  // Add the push pay claim mutation
  const [pushPayClaim] = useMutation(PUSH_PAY_CLAIM_MUTATION);
  const [payPull] = useMutation(PUSH_PAY_PULL_MUTATION);

  const { data: cryptoWallet } = useQuery(CRYPTO_WALLET);
  const { data: fiatWallet, refetch: refetchWallet } = useQuery(
    GET_FIAT_WALLET_QUERY,
    {
      skip: method !== "wallet",
    }
  );

  const [error, setError] = useState({
    name: false,
    phone: false,
    amount: false,
    email: false,
    token: false,
    description: false,
    method: false,
  });

  useEffect(() => {
    const isPullModal = searchParams.get("isPullModal") === "true";
    if (isPullModal) {
      const sender = searchParams.get("sender") || "";
      const receiver = searchParams.get("receiver") || "";
      const methodFromUrl = searchParams.get("method") || "";
      const senderInvId = searchParams.get("senderInvoiceId") || "";
      const receiverInvId = searchParams.get("receiverInvoiceId") || "";

      setSenderPhone(sender);
      setReceiverPhone(receiver);
      setMethod(methodFromUrl);
      setSenderInvoiceId(senderInvId);
      setReceiverInvoiceId(receiverInvId);
      setIsReleaseMode(true);
    }
  }, [searchParams]);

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

  const handlePullRequest = async () => {
    try {
      const { data } = await payPull({
        variables: {
          data: {
            amount,
            email,
            name,
            phone,
            description,
            currency: "KES",
            method,
            token,
          },
        },
      });

      if (data?.payPull) {
        toast.success("Successful request for a payment");
        setIsSubmitting(false);
        onClose();
        const link = `https://app.dollarapp.me/transfer2?isPullModal=true&sender=${phone}&receiver=${phone}&method=${method}&senderInvoiceId=${data.payPull.senderInvoiceId}&receiverInvoiceId=${data.payPull.receiverInvoiceId}`;
        navigator.clipboard.writeText(link);
        toast.success("Link copied to clipboard");
      }
    } catch (error) {
      toast.error("An error occurred while processing your request");
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    const params = new URLSearchParams(window.location.search);
    
    params.delete("isPullModal");
    params.delete("sender");
    params.delete("receiver");
    params.delete("method");
    params.delete("senderInvoiceId");
    params.delete("receiverInvoiceId");

    const newUrl = window.location.pathname + (params.toString() ? `?${params.toString()}` : '');
    router.replace(newUrl);
    
    onClose();
  };

  const handleRelease = async () => {
    setIsSubmitting(true);
    try {
      const { data } = await pushPayClaim({
        variables: {
          data: {
            method,
            receiverPhone,
            senderPhone,
            senderInvoiceId,
            receiverInvoiceId,
            token: null
          },
        },
      });

      if (data?.pushPayClaim?.message) {
        toast.success("Payment released successfully");
        handleModalClose();
      }
    } catch (error: any) {
      toast.error(error.message || "An error occurred while releasing the payment");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => {
    if (isReleaseMode) {
      handleRelease();
    } else {
      let hasError = false;
      const fields = [
        "name",
        "phone",
        "email",
        "description",
        "amount",
        "method",
        "token",
      ] as const;
      fields.forEach((field) => {
        if (!eval(field)) {
          setError((prev) => ({ ...prev, [field]: true }));
          hasError = true;
        } else {
          setError((prev) => ({ ...prev, [field]: false }));
        }
      });

      if (!hasError) {
        setIsSubmitting(true);
        handlePullRequest();
      }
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
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <Drawer
        anchor="bottom"
        open={open}
        onClose={handleModalClose}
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
          <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {!isReleaseMode && (
              <>
                <FormTextInput
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Sender's name"
                  error={error.name}
                />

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
                    Sender Phone Number
                  </Typography>
                  <PhoneNumber
                    value={phone}
                    onChange={(phone) => setPhone(phone)}
                    placeholder="Enter your phone number"
                  />
                </Box>

                <AmountInput
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  error={error.amount}
                  selectedCurrency={selectedCurrency}
                  sx={{ background: "#1E1E24" }}
                />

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
                    Sender's Email
                  </Typography>
                  <EmailInput
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    error={error.email}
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
                          borderColor: error.description
                            ? "#ff0000"
                            : "#575B66",
                          border: "none",
                        },
                        "&:hover fieldset": {
                          borderColor: error.description
                            ? "#ff0000"
                            : "#888888",
                        },
                        "&.Mui-focused fieldset": {
                          border: "1px solid #D6FC3E",
                        },
                      },
                    }}
                  />
                </Box>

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
              </>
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
              sx={submitButtonStyle}
            >
              {isReleaseMode
                ? isSubmitting ? "Releasing..." : "Release"
                : isSubmitting
                ? "Submitting..."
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

export default withAuth(PullTransferModal);