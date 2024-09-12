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
import TokenSelectInput from "@/components/inputComponents/tokenSelectInput";
import PhoneNumber from "@/components/phoneNumber";

const PushPayPage = () => {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [claimLink, setClaimLink] = useState(
    "https://app.dollarapp.me/transfer/claim?sender=11100000021&receiver=254743806016&senderInvoiceId=DOLL/PUSH/USER/-000000017"
  );
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [selectedToken, setSelectedToken] = useState<string>("");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isDataReady, setIsDataReady] = useState(true);
  const [senderPhone, setSenderPhone] = useState("");
  const [senderInvoiceId, setSenderInvoiceId] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [receiverInvoiceId, setReceiverInvoiceId] = useState("");
  const [token, setToken] = useState("");
  const [method, setMethod] = useState("");
  const [methods, setMethods] = useState<
    Array<{ label: string; value: string }>
  >([
    { label: "Crypto", value: "crypto" },
    { label: "Wallet", value: "wallet" },
  ]);

  /**
   * @description Fetch the tokens
   */
  const formatTheClaimLinkQueryParams = () => {
    let query = new URLSearchParams();
    setSenderPhone(query.get("sender")!);
    setReceiverPhone(query.get("receiver")!);
    setSenderInvoiceId(query.get("senderInvoiceId")!);
    setReceiverInvoiceId(query.get("receiverInvoiceId")!);
    setToken(query.get("token")!);
  };

  const getQueryParams = (url: string) => {
    const params = {};
    const urlObj = new URL(url);
    const queryString = urlObj.search;
    const urlParams = new URLSearchParams(queryString);

    for (const [key, value] of urlParams.entries()) {
      params[key] = value;
    }

    console.log("params", params);
    setSenderPhone(params["sender"]);
    setReceiverPhone(params["receiver"]);
    setSenderInvoiceId(params["senderInvoiceId"]);
    setReceiverInvoiceId(params["receiverInvoiceId"]);
    setToken(params["token"] ? params["token"] : "");
  };
  // use hooks
  const [payPush, { loading: pushLoading, error: pushError }] =
    useMutation(PAY_PUSH_MUTATION);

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

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setName(text);
      getQueryParams(text);
    } catch (error) {
      console.error("Failed to read clipboard contents: ", error);
    }
  };

  const handleTokenChange = (token: string) => {
    setSelectedToken(token);
  };

  return (
    <DefaultLayout pageTitle="Transfer Claim">
      <Box sx={{ width: "100%", height: "100vh" }}>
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
              Claim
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
            Withdraw Money,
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
            Withdraw with ease.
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 400,
                color: "#575B66",
                marginBottom: "2px",
                width: "100%",
                paddingBottom: "3px",
              }}
            >
              Enter Claim Link
            </Typography>
            <Box
              sx={{
                display: "flex",
                width: "100%",
              }}
            >
              <TextField
                placeholder="Claim Link"
                value={name}
                onChange={(e) => getQueryParams(e.target.value)}
                error={error.name}
                sx={{
                  backgroundColor: "#1E1E24",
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
                  borderRadius: "3px",
                  height: "56px",
                  fontFamily: "DM Sans",
                  "&:hover": {
                    backgroundColor: "#1E1E24",
                    color: "#D6FC3E",
                  },
                }}
              >
                PASTE
              </Button>
            </Box>
          </Box>

          <Box>
            {isDataReady && (
              <Box sx={{}}>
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
                  <Box sx={{ width: "100%", marginBottom: "20px" }}>
                    <PhoneNumber
                      value={phoneNumber}
                      onChange={(phone) => setPhoneNumber(phone)}
                      placeholder="Enter your phone number"
                    />
                  </Box>
                </Box>

                {/* Sender Invoice Number */}
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "DM Sans",
                      fontWeight: 400,
                      color: "#575B66",
                      marginBottom: "10px",
                    }}
                  >
                    Sender Invoice Number
                  </Typography>
                  <TextField
                    placeholder="5X3I789"
                    value={senderInvoiceId}
                    onChange={(e) => setSenderInvoiceId(e.target.value)}
                    disabled
                    sx={{
                      width: "100%",
                      backgroundColor: "#1E1E24",
                      borderRadius: "3px",
                      marginBottom: "18px",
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
                          borderWidth: "1px",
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

                <Box>
                  <TokenSelectInput
                    token={selectedToken}
                    tokens={tokens}
                    onTokenChange={handleTokenChange}
                    error={error.token}
                    sx={{}}
                  />
                </Box>
              </Box>
            )}
          </Box>
        </Box>

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={submitButtonStyle}
        >
          Claim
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
  marginTop: "3rem",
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
