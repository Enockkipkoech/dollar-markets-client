import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
  Modal,
  Drawer,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useMutation, useQuery } from "@apollo/client";
import { PAY_PUSH_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
  const [claimLink, setClaimLink] = useState(
    "https://app.dollarapp.me/transfer/claim?sender=11100000021&receiver=254743806016&senderInvoiceId=DOLL/PUSH/USER/-000000017"
  );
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
  const [method, setMethod] = useState("");
  const [methods, setMethods] = useState<
    Array<{ label: string; value: string }>
  >([
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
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

  // Function to extract query parameters and auto-fill form fields
  const getQueryParams = (url: string) => {
    try {
      const urlObj = new URL(url);
      const queryString = urlObj.search;
      const urlParams = new URLSearchParams(queryString);

      // Get query parameters
      const sender = urlParams.get("sender") || "";
      const receiver = urlParams.get("receiver") || "";
      const senderInvoiceId = urlParams.get("senderInvoiceId") || "";
      const method = urlParams.get("method") || "";

      // Auto-fill fields with query params
      setSenderPhone(sender);
      setReceiverPhone(receiver);
      setSenderInvoiceId(senderInvoiceId);
      setMethod(method);

      // Disable form fields after auto-filling
      setIsDataReady(false);
    } catch (err) {
      console.error("Invalid URL: ", err);
    }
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

        router.push(`/transfer2/push/details?${query}`);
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
    // Perform validation if necessary
    if (!senderPhone || !receiverPhone || !senderInvoiceId || !method) {
      setError({
        name: !senderPhone,
        phoneNumber: !receiverPhone,
        amount: false,
        email: false,
        token: false,
        method: !method,
      });
      return;
    }

    // Simulate form submission process
    console.log("Claim submitted with the following data:");
    console.log({ senderPhone, receiverPhone, senderInvoiceId, method });
    alert("Claim submitted successfully!");
  };

  // Handle pasting the link from the clipboard
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      getQueryParams(text); // Parse the link and auto-fill the form
    } catch (error) {
      console.error("Failed to read clipboard contents: ", error);
    }
  };

  const handleTokenChange = (token: string) => {
    setSelectedToken(token);
  };

  const [selectedMethod, setSelectedMethod] = useState<string>("crypto");

  const handleMethodChange = (method: string) => {
    setSelectedMethod(method);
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
                        disabled={!isDataReady}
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
                      disabled={!isDataReady}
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

                  {/* <Box>
                    <TokenSelectInput
                      token={selectedToken}
                      tokens={tokens}
                      onTokenChange={handleTokenChange}
                      error={error.token}
                      sx={{}}
                    />
                  </Box> */}
                  <Box>
                    <MethodInput
                      method={selectedMethod}
                      methods={methods}
                      onMethodChange={handleMethodChange}
                      error={error.method}
                      sx={{}}
                      disabled={!isDataReady}
                    />
                  </Box>
                </Box>
              )}
            </Box>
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
              disabled={!isDataReady} // Enable only if data is ready for claiming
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
