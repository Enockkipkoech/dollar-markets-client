import React, { useEffect, useState } from "react";
import { CustomTextField } from "@/components/textFields/textFields";
import { FlexColumnItems } from "@/styles/account-styles";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import { GraphValue, GraphValues } from "@/styles/proTaders-styles";
import { Box, ClickAwayListener, useTheme } from "@mui/material";

interface SwapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (tokenIn: string, tokenOut: string, amountIn: string) => void;
  modalTitle?: string;
  Amount?: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  ButtonTitle?: string;
  cancelText?: string;
  selectAssetTitle?: string;
  assetOptions?: { value: string; label: string }[];
}

const SwapModal: React.FC<SwapModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  modalTitle,
  Amount,
  setAmount,
  ButtonTitle = "Continue",
  cancelText = "Cancel",
  assetOptions = [],
}) => {
  const theme = useTheme();

  const [selectAssetIn, setAssetIn] = useState(
    assetOptions.length > 0 ? assetOptions[0].value : ""
  );
  const [selectAssetOut, setAssetOut] = useState(
    assetOptions.length > 0 ? assetOptions[0].value : ""
  );

  const handleAssetInChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setAssetIn(event.target.value);
  };

  const handleAssetOutChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setAssetOut(event.target.value);
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(selectAssetIn, selectAssetOut, Amount || "");
    }
  };

  useEffect(() => {
    if (selectAssetIn === selectAssetOut) {
      const newOut = assetOptions.find(
        (option) => option.value !== selectAssetIn
      );
      setAssetOut(newOut ? newOut.value : "");
    }
  }, [selectAssetIn]);

  const filteredAssetOutOptions = assetOptions.filter(
    (option) => option.value !== selectAssetIn
  );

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
              bottom: "0",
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
                {modalTitle}
              </header>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <GraphValues
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      mb: 2,
                      mt: 3,
                      width: "100%",
                    }}
                  >
                    <GraphValue>Select Token In</GraphValue>
                    <FlexColumnItems sx={{ width: "100%" }}>
                      {assetOptions.length > 0 && (
                        <select
                          id="select-asset-in"
                          value={selectAssetIn}
                          onChange={handleAssetInChange}
                          style={{
                            fontSize: "12px",
                            borderRadius: "4px",
                            border: "none",
                            marginTop: "2px",
                            color: "#575B66",
                            lineHeight: "14px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            background: "#232329",
                            fontFamily: "DM Sans",
                            width: "100%",
                            padding: "15px",
                          }}
                        >
                          {assetOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </FlexColumnItems>
                  </GraphValues>
                  <GraphValues
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      mb: 2,
                      mt: 3,
                      width: "100%",
                    }}
                  >
                    <GraphValue>Select Token Out</GraphValue>
                    <FlexColumnItems sx={{ width: "100%" }}>
                      {filteredAssetOutOptions.length > 0 && (
                        <select
                          id="select-asset-out"
                          value={selectAssetOut}
                          onChange={handleAssetOutChange}
                          style={{
                            fontSize: "12px",
                            borderRadius: "4px",
                            border: "none",
                            marginTop: "2px",
                            color: "#575B66",
                            lineHeight: "14px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            background: "#232329",
                            fontFamily: "DM Sans",
                            width: "100%",
                            padding: "15px",
                          }}
                        >
                          {filteredAssetOutOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </FlexColumnItems>
                  </GraphValues>
                </Box>
                <Box>
                  <label
                    style={{
                      margin: "1rem 0",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    Amount (KES)
                  </label>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      height: "55px",
                      width: "100%",
                    }}
                  >
                    <CustomTextField
                      placeholder="87000.00"
                      value={Amount}
                      onChange={(e) => {
                        setAmount(e.target.value);
                      }}
                      type="number"
                      sx={{
                        ".MuiInputBase-root": {
                          height: "calc(100% + 1px) !important",
                          borderRadius: "10px",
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
                  </Box>
                </Box>
              </Box>

              <BlueButton
                onClick={handleSubmit}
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

export default SwapModal;
