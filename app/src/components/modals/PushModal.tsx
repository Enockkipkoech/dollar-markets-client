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
import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { InnerDrawer } from "@/styles/common-styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface PushModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (
    amount: string,
    name: string,
    phoneNumber: string,
    email: string,
    token: string,
    method: string
  ) => void;
  modalTitle?: string;
  amount?: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  buttonTitle?: string;
  cancelText?: string;
}

const PushModal: React.FC<PushModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  modalTitle = "Details",
  amount,
  setAmount,
  buttonTitle = "Submit",
  cancelText = "Cancel",
}) => {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [token, setToken] = useState<string>("");
  const [method, setMethod] = useState<string>("");
  const [selectedToken, setSelectedToken] = useState<string>("");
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
      onSubmit(amount!, name, phoneNumber, email, token, method);
      onClose();
    }
  };

  const cryptoData = [
    { code: "BTC", label: "BTC", image: "/BTC.png" },
    { code: "ETH", label: "ETH", image: "/ETH.svg" },
    { code: "BNB", label: "BNB", image: "/BNB.svg" },
    { code: "SOL", label: "SOL", image: "/SOL.svg" },
  ];

  if (!isOpen) return null;

  return (
    <>
      <Box
        onClick={onClose}
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 999,
        }}
      />

      <Box
        sx={{
          position: "fixed",
          background: "#18181C",
          borderTopLeftRadius: "28px",
          borderTopRightRadius: "28px",
          bottom: 0,
          zIndex: 1000,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: "405px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          boxShadow: "0px -2px 10px rgba(0, 0, 0, 0.2)",
        }}
      >
        <InnerDrawer>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 400,
                color: "#FFFFFF",
              }}
            >
              {modalTitle}
            </Typography>
            <Button onClick={onClose}>
              <CloseIcon sx={{ color: "#6C757D" }} />
            </Button>
          </Box>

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
                Phone Number
              </Typography>
              <TextField
                placeholder="e.g 0712345678"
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
              <FormControl
                fullWidth
                error={error.token}
                sx={{ maxWidth: "200px" }}
              >
                <Select
                  value={token}
                  onChange={(e) => {
                    const selectedToken = e.target.value as string;
                    setToken(selectedToken);
                    setSelectedToken(cryptoData.find(
                      (crypto) => crypto.code === selectedToken
                    )?.image || "");
                  }}
                  sx={tokenSelectStyle}
                  displayEmpty
                  IconComponent={KeyboardArrowDownIcon}
                  renderValue={(value) => {
                    const tokenImage = cryptoData.find(
                      (crypto) => crypto.code === value
                    )?.image;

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
                            style={{ width: "20px", height: "20px",position: "absolute", top: "4px", right: "5px" }}
                          />
                        )}
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                        >
                          {value}
                        </Typography>
                      </Box>
                    );
                  }}
                >
                  {cryptoData.map((crypto) => (
                    <MenuItem key={crypto.code} value={crypto.code}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <img
                          src={crypto.image}
                          alt={crypto.label}
                          style={{ width: "20px", height: "20px" }}
                        />
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                        >
                          {crypto.label}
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
                >
                  <MenuItem value="bank">Card</MenuItem>
                  <MenuItem value="mobile">Mpesa</MenuItem>
                  <MenuItem value="crypto">Crypto</MenuItem>
                  <MenuItem value="wallet">Wallet</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={submitButtonStyle}
          >
            {buttonTitle}
          </Button>

          <Button onClick={onClose} variant="text" sx={cancelButtonStyle}>
            {cancelText}
          </Button>
        </InnerDrawer>
      </Box>
    </>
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

export default PushModal;
