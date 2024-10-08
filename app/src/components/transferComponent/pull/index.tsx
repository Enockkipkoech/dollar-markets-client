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
import { useRouter } from "next/navigation";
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
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const theme = useTheme();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [token, setToken] = useState("");
  const [method, setMethod] = useState<string>("Crypto");
  const [selectedToken, setSelectedToken] = useState<string>("");

  const [methods, setMethods] = useState<
    Array<{ label: string; value: string }>
  >([
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ]);

  const router = useRouter();

  // use hooks
  const [payPull, { loading: pushLoading, error: pushError }] = useMutation(
    PUSH_PAY_PULL_MUTATION
  );

  //  actions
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
      const { data } = await payPull({
        variables: {
          data: {
            amount: opts.amount,
            email: opts.email,
            name: opts.name,
            phone: opts.phone,
            description: opts.description,
            currency: "KES",
            method: opts.method,
            token: opts.token,
          },
        },
      });

      if (data?.payPull) {
        setResponse({
          email: data.payPull.email,
          link: data.payPull.link,
          message: data.payPull.message,
          token: data.payPull.token,
        });
        toast.success("Successful request for a payment");
      }
    } catch (error) {
      if (pushError?.message) {
        toast.error(pushError.message);
      }
      toast.error("An error occurred while processing your request");
    }
  };

  const [response, setResponse] = useState<{
    email?: string;
    link: string;
    message: string;
    token?: string;
  }>({
    email: "",
    link: "",
    message: "",
    token: "",
  });
  const [error, setError] = useState({
    name: false,
    phone: false,
    amount: false,
    email: false,
    token: false,
    description: false,
    method: false,
  });

  const handleSubmit = () => {
    let hasError = false;
    // Validate fields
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
      console.log(field, eval(field));
    });

    if (!hasError) {
      handlePullRequest({
        amount: amount!,
        name,
        phone: phone,
        email: email,
        description,
        method: method!,
        token: token,
      }).then(() => {
        onClose();
      });
    }
  };

  const {
    loading: cryptoLoading,
    error: cryptoError,
    data: cryptoWallet,
  } = useQuery(CRYPTO_WALLET);

  const {
    loading: walletLOading,
    error: walletLError,
    data: fiatWallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    skip: method !== "wallet",
  });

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

  // Method change handler
  const handleMethodChange = (newMethod: string) => {
    setMethod(newMethod);
    // Reset token when changing methods
    setToken("");
    setSelectedToken("");
  };

  const handleTokenChange = (newToken: string) => {
    setToken(newToken);
    setSelectedToken(newToken);
  };

  const [selectedMethod, setSelectedMethod] = useState<string>("crypto");

  // const handleMethodChange = (method: string) => {
  //   setSelectedMethod(method);
  // };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {/* Name Field */}
            <Box>
              <FormTextInput
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                error={error.name}
                sx={{}}
              />
            </Box>

            {/* Phone Number Field */}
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

              <Box sx={{ width: "100%" }}>
                <PhoneNumber
                  value={phone}
                  onChange={(phone) => setPhone(phone)}
                  placeholder="Enter your phone number"
                />
              </Box>
            </Box>

            {/* Amount Field */}
            <Box>
              <AmountInput
                value={amount}
                onChange={handleAmountChange}
                placeholder="0.00"
                error={error.amount}
                selectedCurrency={selectedCurrency}
                sx={{ background: "#1E1E24" }}
              />
            </Box>

            {/* Email Field */}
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
                onChange={handleEmailChange}
                placeholder="example@gmail.com"
                error={error.email}
                sx={{}}
              />
            </Box>

            {/* Email Field */}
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
                  background: error.description ? "#1E1E24" : "#1E1E24",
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
            <MethodInput
              method={method}
              methods={methods}
              onMethodChange={handleMethodChange}
              error={error.method}
              sx={{}}
            />

            {/* Select Token */}
            {method === "crypto" && (
              <TokenSelectInput
                token={selectedToken}
                tokens={tokens}
                onTokenChange={handleTokenChange}
                error={error.token}
                sx={{}}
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
              sx={submitButtonStyle}
            >
              Submit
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
