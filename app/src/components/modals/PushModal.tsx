import { Box, Button, ClickAwayListener, TextField, Typography, useTheme } from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { InnerDrawer } from '@/styles/common-styles';

interface PushModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: string, name: string, phoneNumber: string) => void;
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
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState({
    name: false,
    phoneNumber: false,
    amount: false,
  });

  const handleSubmit = () => {
    let hasError = false;

    if (!name) {
      setError((prevError) => ({ ...prevError, name: true }));
      hasError = true;
    } else {
      setError((prevError) => ({ ...prevError, name: false }));
    }

    if (!phoneNumber) {
      setError((prevError) => ({ ...prevError, phoneNumber: true }));
      hasError = true;
    } else {
      setError((prevError) => ({ ...prevError, phoneNumber: false }));
    }

    if (!amount) {
      setError((prevError) => ({ ...prevError, amount: true }));
      hasError = true;
    } else {
      setError((prevError) => ({ ...prevError, amount: false }));
    }

    if (!hasError) {
      onSubmit(amount!, name, phoneNumber);
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <ClickAwayListener onClickAway={onClose}>
          <Box
            sx={{
              position: "fixed",
              background: "#18181C",
              borderTopLeftRadius: '28px',
              borderTopRightRadius: '28px',
              bottom: 0,
              zIndex: 1000,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%',
              maxWidth: '405px',
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              boxShadow: '0px -2px 10px rgba(0, 0, 0, 0.2)',
            }}
          >
           <InnerDrawer>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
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
                    background: error.phoneNumber ? "#1E1E24" : theme.palette.background.default,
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
                    background: error.amount ? "#1E1E24" : theme.palette.background.default,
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
            </Box>

            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              sx={{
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
              }}
            >
              {buttonTitle}
            </Button>

            <Button
              onClick={onClose}
              variant="text"
              sx={{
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
              }}
            >
              {cancelText}
            </Button>
            </InnerDrawer>
          </Box>
        </ClickAwayListener>
      )}
    </>
  );
};

export default PushModal;