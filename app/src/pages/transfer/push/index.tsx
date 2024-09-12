import {
  Box,
  Button,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useMutation, useQuery } from "@apollo/client";
import { PAY_PUSH_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import DefaultLayout from "@/components/layouts";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";
import PhoneNumber from "@/components/phoneNumber";
import FormTextInput from "@/components/inputComponents/textInput";
import AmountInput from "@/components/inputComponents/amountInput";
import EmailInput from "@/components/inputComponents/emailInput";
import TokenSelectInput from "@/components/inputComponents/tokenSelectInput";
import MethodInput from "@/components/inputComponents/methodInput";

const PushPayPage = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const theme = useTheme();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [token, setToken] = useState("");
  const [method, setMethod] = useState<string>("");
  const [selectedToken, setSelectedToken] = useState<string>("");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [methods, setMethods] = useState<
    Array<{ label: string; value: string }>
  >([
    { label: "Crypto", value: "crypto" },
    { label: "Wallet", value: "wallet" },
  ]);

  // use hooks
  const [payPush, { loading: pushLoading, error: pushError }] =
    useMutation(PAY_PUSH_MUTATION);

  //  actions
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
        setResponse({
          email: data.payPush.email,
          link: data.payPush.link,
          message: data.payPush.message,
          token: data.payPush.token,
        });
        toast.success("Payment link generated successfully");

        let query = new URLSearchParams();

        query.set("email", data.payPush.email);
        query.set("link", data.payPush.link);
        query.set("message", data.payPush.message);
        query.set("token", data.payPush.token);

        router.push(`/transfer/push/details?${query}`);
      }
    } catch (error) {
      console.error("error", error);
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
    phoneNumber: false,
    amount: false,
    email: false,
    token: false,
    method: false,
  });

  const handleSubmit = () => {
    let hasError = false;

    // Validate fields
    const fields = [
      "name",
      "phoneNumber",
      "amount",
      "token",
      "method",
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
      handlePush({
        amount: amount!,
        name,
        phone: phoneNumber,
        email,
        token,
        method,
      });
    }
  };

  const {
    loading: walletLoading,
    error: walletError,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    if (wallet) {
      setTokens(wallet.myCryptoWallet);
      const defaultToken = tokens.find((crypto) => crypto.symbol === "USDT");
      setToken(defaultToken?.address || "");
    }

    const defaultmethod = methods.find((method) => method.value === "crypto");
    setMethod(defaultmethod?.value || "");
  }, [wallet]);

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleTokenChange = (token: string) => {
    setSelectedToken(token);
  };

  const [selectedMethod, setSelectedMethod] = useState<string>('crypto');

  const handleMethodChange = (method: string) => {
    setSelectedMethod(method);
  };

  return (
    <DefaultLayout pageTitle="Transfer | Push">
      <Box sx={{ height: "100%", overflowY: "auto", scrollBehavior: "smooth" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.2rem",
          }}
        >
          <Box
            sx={{
              m: 1,
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
            }}
          >
            <ArrowBackIcon
              sx={{
                color: theme.palette.secondary.main,
                cursor: "pointer",
              }}
              onClick={() => router.push("/transfer")}
            />
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 400,
                color: "#FFFFFF",
              }}
            >
              Push
            </Typography>
          </Box>
        </Box>
        {/* describe pushing  */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            paddingLeft: "4px",
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontWeight: 700,
              fontSize: "28px",
              lineHeight: "36.46px",
            }}
          >
            Send Money,
            <br /> <span style={{ color: "#D6FC3E" }}>
              Anywhere
            </span> Anytime{" "}
          </Typography>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontWeight: 400,
              fontSize: "14px",
            }}
          >
            It's that simple.
          </Typography>
        </Box>

        <Box sx={{ mt: 3 }} />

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
              Phone Number
            </Typography>
            <Box sx={{ width: "100%" }}>
              <PhoneNumber
                value={phoneNumber}
                onChange={(phone) => setPhoneNumber(phone)}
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
            <EmailInput
              value={email}
              onChange={handleEmailChange}
              placeholder="example@gmail.com"
              error={error.email}
              sx={{}}
            />
          </Box>

          {/* Select Token */}
          <Box>
            <TokenSelectInput
              token={selectedToken}
              tokens={tokens}
              onTokenChange={handleTokenChange}
              error={error.token}
              sx={{}}
            />
          </Box>

          {/* Select Method */}
          <Box>
            <MethodInput
              method={selectedMethod}
              methods={methods}
              onMethodChange={handleMethodChange}
              error={error.method}
              sx={{ }}
            />
          </Box>
        </Box>

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={submitButtonStyle}
        >
          Submit
        </Button>
      </Box>
    </DefaultLayout>
  );
};

const textFieldStyle = {
  background: "#1E1E24",
  borderRadius: "3px",
  "& .MuiInputBase-root": {
    color: "#FFFFFF",
    fontFamily: "DM Sans",
  },
  "& .MuiInputLabel-root": {
    color: "#575B66",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#575B66",
  },
};

const selectStyle = {
  background: "#1E1E24",
  color: "#FFFFFF",
  "& .MuiSelect-icon": {
    color: "#FFFFFF",
  },
};

const submitButtonStyle = {
  fontFamily: "DM Sans",
  fontWeight: 500,
  fontSize: "16px",
  textTransform: "none",
  width: "100%",
  borderRadius: "8px",
  background: "#D6FC3E",
  color: "#000",
  marginTop: "24px",
  marginBottom: "24px",
  padding: "12px 0",
  "&:hover": {
    background: "#C1E636",
  },
};

const cancelButtonStyle = {
  fontFamily: "DM Sans",
  fontWeight: 400,
  fontSize: "14px",
  textTransform: "none",
  width: "100%",
  borderRadius: "8px",
  color: "#575B66",
  marginTop: "24px",
  "&:hover": {
    background: "transparent",
    color: "#FFFFFF",
  },
};

const tokenSelectStyle = {
  background: "#1E1E24",
  borderRadius: "3px",
  height: "46px",
  "& .MuiSelect-icon": {
    color: "#575B66",
  },
  "& .MuiInputBase-root": {
    color: "#FFFFFF",
    fontFamily: "DM Sans",
  },
  "& .MuiInputBase-root::placeholder": {
    color: "#888888",
  },
};

export default withAuth(PushPayPage);
