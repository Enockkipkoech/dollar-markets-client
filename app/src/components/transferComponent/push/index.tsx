import { Box, Button, Drawer, Typography, useTheme } from "@mui/material";
import React, { ReactElement, useEffect, useState } from "react";
import { CRYPTO_WALLET } from "@/queries/explore";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { useMutation, useQuery } from "@apollo/client";
import { PAY_PUSH_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { usePriceContext } from "@/context/PriceContext";
import PhoneNumber from "@/components/phoneNumber";
import FormTextInput from "@/components/inputComponents/textInput";
import AmountInput from "@/components/inputComponents/amountInput";
import EmailInput from "@/components/inputComponents/emailInput";
import TokenSelectInput from "@/components/inputComponents/tokenSelectInput";
import MethodInput from "@/components/inputComponents/methodInput";

interface ModalProps {
  children?: ReactElement;
}

interface PushModalProps extends ModalProps {
  open: boolean;
  onClose: () => void;
}

const PushTransferModal: React.FC<PushModalProps> = ({ open, onClose }) => {
  const { currency: selectedCurrency } = usePriceContext();
  const theme = useTheme();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [tokens, setTokens] = useState<Array<any>>([]);
  const [token, setToken] = useState("");
  const [method, setMethod] = useState<string>("Crypto");
  const [selectedToken, setSelectedToken] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const [methods, setMethods] = useState<
    Array<{ label: string; value: string }>
  >([
    { label: "Crypto Wallet", value: "crypto" },
    { label: "Dollar Wallet", value: "wallet" },
  ]);

  const [payPush, { loading: pushLoading, error: pushError }] =
    useMutation(PAY_PUSH_MUTATION);

  // useEffect(() => {
  //   // Check if `isClaimModal` is present in the query parameters
  //   const queryParams = new URLSearchParams(window.location.search);
  //   const isClaimModal = queryParams.get("isClaimModal");

  //   if (isClaimModal === "true") {
  //     // If isClaimModal is true, open the modal
  //     onClose();
  //   }
  // }, []);

  const handlePush = async (opts: {
    amount: string;
    email: string;
    name?: string;
    phone: string;
    method: string;
    token?: string;
  }) => {
    try {
      setIsSubmitting(true);
      const { data } = await payPush({
        variables: {
          data: opts,
        },
      });

      if (data?.payPush) {
        toast.success("Payment link generated successfully");
        // Append the isClaimModal flag to the query parameters
        const query = new URLSearchParams({
          email: data.payPush.email,
          link: data.payPush.link,
          message: data.payPush.message,
          token: data.payPush.token,
          // isClaimModal: "true", // Append this to ensure the modal opens when the link is followed
        });
        setIsSubmitting(false); // Reset the submitting state
        onClose();
        // router.push(`/transfer2/push/details?${query}`);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(
        pushError?.message || "An error occurred while processing your request"
      );
      setIsSubmitting(false);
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
    const errors = {
      name: !name,
      phoneNumber: !phoneNumber,
      amount: !amount,
      email: !email,
      token: !selectedToken,
      method: !selectedMethod,
    };

    if (Object.values(errors).includes(true)) {
      toast.error("Please fill in all required fields");
      return;
    }

    handlePush({
      amount,
      name,
      phone: phoneNumber,
      email,
      token: selectedToken,
      method: method,
    }).then(() => {
      onClose();  // Close the modal after submission
    }).catch((error) => {
      console.error("Error:", error);
      toast.error(
        pushError?.message || "An error occurred while processing your request"
      );
    });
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
      setTokens(cryptoWallet.myCryptoWallet); // Set tokens for crypto wallet
      const defaultToken = cryptoWallet.myCryptoWallet.find(
        (crypto) => crypto.symbol === "USDT"
      );
      setToken(defaultToken?.address || "");
    } else if (method === "wallet" && fiatWallet) {
      setTokens([{ symbol: "USD", address: "USD" }]); // Set USD for fiat wallet
      setSelectedToken("USD");
    }
  }, [method, cryptoWallet, fiatWallet]);

  // Method change handler
  const handleMethodChange = (method: string) => {
    console.log("Method:", method);
    setMethod(method); // Update selected method
    if (method === "crypto") {
      setTokens(cryptoWallet?.myCryptoWallet || []); // Set crypto tokens
      setSelectedToken(cryptoWallet?.myCryptoWallet[0]?.address || "");
    } else if (method === "wallet") {
      refetchWallet(); // Refetch fiat wallet data
      setTokens([{ symbol: "USD", address: "USD" }]); // Set USD for wallet
      setSelectedToken("USD");
    }
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleTokenChange = (token: string) => {
    setSelectedToken(token);
  };

  const [selectedMethod, setSelectedMethod] = useState<string>("crypto");

  // const handleMethodChange = (method: string) => {
  //   setSelectedMethod(method);
  // };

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
        <Box sx={{ width: "100%" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {/* {/ Name Field /} */}
            <Box>
              <FormTextInput
                label="Enter Receiver's Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                error={error.name}
                sx={{}}
              />
            </Box>

            {/* {/ Phone Number Field /} */}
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
              <Box sx={{}}>
                <PhoneNumber
                  value={phoneNumber}
                  onChange={(phone) => setPhoneNumber(phone)}
                  placeholder="Enter your phone number"
                />
              </Box>
            </Box>

            {/* {/ Amount Field /} */}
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

            {/* {/ Email Field /} */}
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
                Receiver's Email
              </Typography>
              <EmailInput
                value={email}
                onChange={handleEmailChange}
                placeholder="example@gmail.com"
                error={error.email}
                sx={{}}
              />
            </Box>

            {/* {/ Select Method /} */}
            <MethodInput
              method={method}
              methods={methods}
              onMethodChange={handleMethodChange}
              error={error.method}
              sx={{}}
            />

            {/* {/ Select Token /} */}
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
          {/* {/ </Box> /} */}

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              marginTop: "2rem",
            }}
          >
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={isSubmitting}
              sx={submitButtonStyle}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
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

export default PushTransferModal;