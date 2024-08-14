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

const PushPayPage = () => {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [claimLink, setClaimLink] = useState(
    "https://app.dollarapp.me/pushpay/claim?sender=11100000021&receiver=254743806016&senderInvoiceId=DOLL/PUSH/USER/-000000017"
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
        console.log("data", data);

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

  return (
    <DefaultLayout pageTitle="Transfer Claim">
      <AuthRequireWrapper>
        <Box sx={{ width: "100%", height: "100vh" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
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
                Claim Transfer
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
              Transfer Money,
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
              Send money to anyone, anywhere, anytime. It's that simple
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
                  placeholder="e.g Claim Link"
                  value={name}
                  onChange={(e) => getQueryParams(e.target.value)}
                  error={error.name}
                  sx={{
                    background: error.name ? "#1E1E24" : "#1E1E24",
                    borderRadius: "3px",
                    "& .MuiInputBase-root": {
                      color: "#FFFFFF",
                      fontFamily: "DM Sans",
                    },
                    "& .MuiInputBase-root::placeholder": {
                      color: "#1E1E24",
                    },
                    flexGrow: 1,
                    marginRight: "8px", // space between the TextField and the Button
                  }}
                />
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#1E1E24",
                    color: "#D6FC3E",
                    borderRadius: "3px",
                    height: "56px",
                  }}
                >
                  PASTE
                </Button>
              </Box>
            </Box>

            <Box>
              {isDataReady && (
                <Box sx={{}}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "DM Sans",
                      fontWeight: 400,
                      color: "#575B66",
                      marginBottom: "10px",
                    }}
                  >
                    Sender Phone
                  </Typography>
                  <TextField
                    placeholder="e.g 0712345678"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    type="number"
                    disabled
                    sx={{
                      width: "100%",
                      background: theme.palette.background.default,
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
                      placeholder="e.g  123456"
                      value={senderInvoiceId}
                      onChange={(e) => setSenderInvoiceId(e.target.value)}
                      disabled
                      sx={{
                        width: "100%",
                        background: "#1E1E24",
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

                  {/* <Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "DM Sans",
                        fontWeight: 400,
                        color: "#575B66",
                        marginBottom: "10px",
                      }}
                    >
                      Receiver Invoice Number
                    </Typography>
                    <TextField
                      placeholder="e.g Receiver Invoice Number"
                      value={email}
                      onChange={(e) => setReceiverInvoiceId(e.target.value)}
                      sx={{
                        width: "100%",
                        background: "#1E1E24",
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
                  </Box> */}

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
                      Token
                    </Typography>
                    <TextField
                      placeholder="e.g 0712345678"
                      value={receiverPhone}
                      onChange={(e) => setReceiverPhone(e.target.value)}
                      disabled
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

                  {/* Sender Invoice Number */}
                  {/* <Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "DM Sans",
                        fontWeight: 400,
                        color: "#575B66",
                        marginBottom: "10px",
                      }}
                    >
                      Payment Method
                    </Typography>
                    <TextField
                      placeholder="e.g crypto"
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                      sx={{
                        width: "100%",
                        background: "#1E1E24",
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
                  </Box> */}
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
      </AuthRequireWrapper>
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

export default PushPayPage;
