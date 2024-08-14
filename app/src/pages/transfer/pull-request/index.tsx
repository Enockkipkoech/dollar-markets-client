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
import { PAY_PUSH_MUTATION, PUSH_PAY_PULL_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import DefaultLayout from "@/components/layouts";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const PushPayPage = () => {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [currency, setCurrency] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  // use hooks
  const [payPull, { loading: pushLoading, error: pushError }] = useMutation(
    PUSH_PAY_PULL_MUTATION
  );

  //  actions
  const handlePullRequest = async (opts: {
    amount: string;
    currency: string;
    name?: string;
    phone: string;
    description: string;
  }) => {
    try {
      const { data } = await payPull({
        variables: {
          data: {
            amount: opts.amount,
            currency: opts.currency,
            name: opts.name,
            phone: opts.phone,
            description: opts.description,
          },
        },
      });

      if (data?.payPull) {
        console.log("data", data);

        setResponse({
          email: data.payPull.email,
          link: data.payPull.link,
          message: data.payPull.message,
          token: data.payPull.token,
        });
        toast.success("Sucessfull request for a payment");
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
    phone: false,
    amount: false,
    currency: false,
    token: false,
    description: false,
  });

  const handleSubmit = () => {
    let hasError = false;

    // Validate fields
    const fields = [
      "name",
      "phome",
      "currency",
      "description",
      "amount",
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
      handlePullRequest({
        amount: amount!,
        name,
        phone: phone,
        currency: currency,
        description,
      });
    }
  };

  return (
    <DefaultLayout pageTitle="Transfer | Push">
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
                Pull/Request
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
              Request money from anyone, anywhere in the world. All you need is
              a phone number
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
                placeholder="e.g Jane Doe"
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
                Receiver Phone Number
              </Typography>
              <TextField
                placeholder="e.g 0712345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={error.phone}
                sx={{
                  width: "100%",
                  background: error.phone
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
                Amount (KES)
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
                placeholder="e.g email@gmail.com"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                error={error.currency}
                sx={{
                  width: "100%",
                  background: error.currency ? "#1E1E24" : "#1E1E24",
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
                placeholder="e.g Description"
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
                  "& .MuiInputBase-root::placeholder": {
                    color: "#1E1E24",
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
  marginTop: "24px",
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
