import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { InnerDrawer } from "@/styles/common-styles";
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
      console.log("M wallet Crypto ", wallet.myCryptoWallet);
      setToken(defaultToken?.address || "");
    }

    const defaultmethod = methods.find((method) => method.value === "crypto");
    setMethod(defaultmethod?.value || "");
  }, [wallet]);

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
            <Typography
              variant="body2"
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 400,
                color: "#575B66",
                marginBottom: "8px",
              }}
            >
              Name
            </Typography>
            <TextField
              placeholder="Kelvin Kamande"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={error.name}
              sx={{
                width: "100%",
                background: error.name ? "#1E1E24" : "#1E1E24",
                borderRadius: "3px",
                "& .MuiInputBase-root": {
                  color: "#FFFFFF",
                  fontFamily: "DM Sans",
                },
                "& .MuiInputBase-root::placeholder": {
                  color: "#1E1E24",
                },
              }}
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
            {/* <TextField
              placeholder="+254-712-345-678"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              error={error.phoneNumber}
              sx={{
                width: "100%",
                background: error.phoneNumber
                  ? "#1E1E24"
                  : theme.palette.background.default,
                borderRadius: "3px",
                "& .MuiInputBase-root": {
                  color: "#FFFFFF",
                  fontFamily: "DM Sans",
                },
                "& .MuiInputBase-root::placeholder": {
                  color: "#888888",
                },
              }}
            /> */}
            <Box sx={{ width: "100%" }}>
              <PhoneNumber
                value={phoneNumber}
                onChange={(phone) => setPhoneNumber(phone)}
                placeholder="Enter your phone number"
                // The error prop is optional, so you can omit it if there's no error
              />
            </Box>
          </Box>

          {/* Amount Field */}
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
              Amount ({selectedCurrency || "USD"})
            </Typography>
            <TextField
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              type="number"
              error={error.amount}
              sx={{
                width: "100%",
                background: error.amount
                  ? "#1E1E24"
                  : theme.palette.background.default,
                borderRadius: "3px",
                "& .MuiInputBase-root": {
                  color: "#FFFFFF",
                  fontFamily: "DM Sans",
                },
                "& .MuiInputBase-root::placeholder": {
                  color: "#888888",
                },
              }}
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
                {`Equivalent to ${"0.00"} ${selectedCurrency}`}
              </Typography>
            </Box>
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
              Email
            </Typography>
            <TextField
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error.email}
              sx={{
                width: "100%",
                background: error.email ? "#1E1E24" : "#1E1E24",
                borderRadius: "3px",
                "& .MuiInputBase-root": {
                  color: "#FFFFFF",
                  fontFamily: "DM Sans",
                },
                "& .MuiInputBase-root::placeholder": {
                  color: "#1E1E24",
                },
              }}
            />
          </Box>

          {/* Select Token */}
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
              Select Token
            </Typography>
            <FormControl fullWidth error={error.token}>
              <Select
                value={token || (tokens.length > 0 ? tokens[0].address : "")}
                onChange={(e) => {
                  const selectedToken = e.target.value as string;
                  setToken(selectedToken);
                  setSelectedToken(
                    tokens.find((crypto) => crypto.address === selectedToken)
                      ?.symbol || ""
                  );
                }}
                sx={tokenSelectStyle}
                displayEmpty
                IconComponent={KeyboardArrowDownIcon}
                renderValue={(value) => {
                  console.log("Value ", value);
                  let symbol = tokens.find(
                    (crypto) => crypto.address === value
                  )?.symbol;

                  let tokenImage = `/currency/${symbol}.svg`;

                  return (
                    <Box
                      sx={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      {tokenImage && (
                        <img
                          src={tokenImage}
                          alt={value}
                          style={{
                            width: "20px",
                            height: "20px",
                            position: "absolute",
                            top: "4px",
                            right: "5px",
                          }}
                        />
                      )}
                      <Typography
                        variant="body2"
                        sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                      >
                        {symbol || "Select Token"}
                      </Typography>
                    </Box>
                  );
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 200,
                      width: "auto",
                    },
                  },
                  MenuListProps: {
                    sx: {
                      "& .MuiMenuItem-root": {
                        fontFamily: "DM Sans",
                        color: "#FFFFFF",
                      },
                    },
                  },
                }}
              >
                {tokens.map((crypto) => (
                  <MenuItem key={crypto.symbol} value={crypto.address}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <img
                        src={`/currency/${crypto.symbol}.svg`}
                        alt={crypto.symbol}
                        style={{ width: "20px", height: "20px" }}
                      />
                      <Typography
                        variant="body2"
                        sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                      >
                        {crypto.symbol}
                      </Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Select Method */}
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
              Select Method
            </Typography>
            <FormControl fullWidth error={error.method}>
              <Select
                value={method}
                onChange={(e) => setMethod(e.target.value as string)}
                sx={selectStyle}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 200,
                      width: "auto",
                    },
                  },
                  MenuListProps: {
                    sx: {
                      "& .MuiMenuItem-root": {
                        fontFamily: "DM Sans",
                        color: "#FFFFFF",
                      },
                    },
                  },
                }}
              >
                {methods.map((method) => (
                  <MenuItem value={method.value}>{method.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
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
