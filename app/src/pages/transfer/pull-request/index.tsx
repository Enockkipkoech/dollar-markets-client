import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import React, { useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useMutation, useQuery } from "@apollo/client";
import { PUSH_PAY_PULL_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import DefaultLayout from "@/components/layouts";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/navigation";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";
import FormTextInput from "@/components/inputComponents/textInput";
import PhoneNumber from "@/components/phoneNumber";
import AmountInput from "@/components/inputComponents/amountInput";
import EmailInput from "@/components/inputComponents/emailInput";

const PushPayPage = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const theme = useTheme();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");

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
        toast.success("Sucessfull request for a payment");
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
  });

  const handleSubmit = () => {
    let hasError = false;

    // Validate fields
    const fields = ["name", "phone", "email", "description", "amount"] as const;
    fields.forEach((field) => {
      if (!eval(field)) {
        setError((prev) => ({ ...prev, [field]: true }));
        hasError = true;
      } else {
        setError((prev) => ({ ...prev, [field]: false }));
      }
    });

    if (!hasError) {
      handlePullRequest({
        amount: amount!,
        name,
        phone: phone,
        email: email,
        description,
      });
    }
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  return (
    <DefaultLayout pageTitle="Transfer | Push">
      <Box sx={{ width: "100%", height: "100%" }}>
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
              Pull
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
            Request Money,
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
            All you need is phone number.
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
              Receiver Phone Number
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
