import React, { useState } from "react";
import { CustomTextField } from "@/components/textFields/textFields";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import { Box, ClickAwayListener, Typography, useTheme } from "@mui/material";
import { ValidateAmount } from "@/utils/validators";

interface WIthdrawFiatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  modalTitle?: string;
  amount?: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ButtonTitle?: string;
  cancelText?: string;
}

const WIthdrawFiatModal: React.FC<WIthdrawFiatModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  modalTitle,
  amount,
  onChange,
  setAmount,
  ButtonTitle = "Withdraw",
  cancelText = "Cancel",
}) => {
  const theme = useTheme();

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    const validationError = ValidateAmount(newValue);
    setError(validationError);
    setAmount(newValue);
  };

  return (
    <>
      {isOpen && (
        <ClickAwayListener onClickAway={onClose}>
          <Box
            sx={{
              background: theme.palette.growMoneyBg.default,
              borderTopLeftRadius: "28px",
              borderTopRightRadius: "28px",
              position: "fixed !important",
              bottom: "4rem",
              zIndex: 1000,
              left: "50%",
              transform: "translateX(-50%)",
              "@media (min-width: 600px)": {
                width: "396px",
                left: "50%",
                transform: "translateX(-50%)",
              },
              "@media (max-width: 599px)": {
                width: "100vw",
                left: "0",
                transform: "none",
              },
            }}
          >
            <InnerDrawer>
              <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />
              <header
                style={{
                  paddingTop: "3rem",
                  color: theme.palette.primary.main,
                  fontFamily: "DM Sans",
                  fontSize: "1.2rem",
                }}
              >
                {modalTitle || "Withdraw Funds"}
              </header>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  padding: "1rem 0",
                }}
              >
                <Box>
                  <label
                    style={{
                      margin: "2rem 0",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    Amount (KSH)
                  </label>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "55px",
                      width: "100%",
                    }}
                  >
                    <CustomTextField
                      placeholder="87000.00"
                      value={amount || ""}
                      onChange={handleChange}
                      type="number"
                      sx={{
                        ".MuiInputBase-root": {
                          height: "calc(100% + 1px) !important",
                          borderColor: error ? "red" : "inherit",
                          borderWidth: error ? "2px" : "1px",
                          borderStyle: "solid",
                        },
                        "& input::placeholder": {
                          fontFamily: "DM Sans",
                        },
                        "& input": {
                          fontFamily: "DM Sans",
                        },
                        fontFamily: "DM Sans",
                        width: "100%",
                      }}
                    />
                    {error && (
                      <Typography sx={{ color: "red", fontFamily: "DM Sans" }}>
                        {error}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>

              <BlueButton
                onClick={onSubmit}
                sx={{
                  margin: "30px 0 5px 0",
                  color: "#000",
                  background: theme.palette.secondary.main,
                  ":hover": {
                    background: theme.palette.secondary.main,
                  },
                  fontFamily: "DM Sans",
                }}
              >
                {ButtonTitle}
              </BlueButton>
              <BlueButton
                onClick={onClose}
                sx={{
                  background: "transparent",
                  fontWeight: "400",
                  color: "#575B66",
                  fontFamily: "DM Sans",
                }}
              >
                {cancelText}
              </BlueButton>
            </InnerDrawer>
          </Box>
        </ClickAwayListener>
      )}
    </>
  );
};

export default WIthdrawFiatModal;
