import React, { useEffect, useState } from "react";
import { Box, ClickAwayListener, useTheme } from "@mui/material";
import { InnerDrawer } from "@/styles/common-styles";
import { CustomTextField } from "@/components/textFields/textFields";
import { BlueButton } from "@/styles/Buttons";
import { GraphValue, GraphValues } from "@/styles/proTaders-styles";
import { FlexColumnItems } from "@/styles/account-styles";
import { useQuery } from "@apollo/client";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { CRYPTO_WALLET } from "@/queries/explore";
import { usePriceContext } from "@/context/PriceContext";

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (withdrawAsset: string, amountIn: string, to: string) => void; // Adjust this type according to your actual submission logic
  modalTitle?: string;
  Address?: string;
  setAddress: React.Dispatch<React.SetStateAction<string>>;
  Amount?: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  ButtonTitle?: string;
  AddressLabel?: string;
  cancelText?: string;
  selectAssetTitle?: string;
  assetOptions?: { value: string; label: string }[];
}

const WithdrawModal: React.FC<WithdrawModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  modalTitle,
  Address,
  setAddress,
  Amount,
  setAmount,
  ButtonTitle = "Continue",
  AddressLabel = "Address",
  cancelText = "Cancel",
  selectAssetTitle,
  assetOptions = [],
}) => {
  const theme = useTheme();
  const [tokens, setTokens] = useState<any>([]);
  const [withdrawAsset, setWithdrawAsset] = useState("");
  const [to, setTo] = useState("");
  const { currency: selectedCurrency, convertPrice } = usePriceContext();

  const [selectAsset, setAsset] = useState(
    assetOptions.length > 0 ? assetOptions[0].value : ""
  ); // Default value or you can set it dynamically based on props or state

  const handleAssetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value === "KES") {
      setAddress(event.target.value);
    }
  };

  // Fetch current user data including pkAddress
  const { loading: currentUserLoading, data: currentUserData } = useQuery(
    GET_CURRENT_USER_QUERY,
    {
      variables: {},
    }
  );

  const SendAmount = async () => {
    console.log("Send amount to the address");
    onSubmit(withdrawAsset, Amount!, to);
  };

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    if (!currentUserLoading && currentUserData?.currentUser?.pkAddress) {
      const fullAddress = currentUserData.currentUser.pkAddress;
      const truncatedAddress =
        fullAddress.substring(0, 5) +
        "..." +
        fullAddress.substring(fullAddress.length - 5);
      setAddress(truncatedAddress);
    }

    if (wallet) {
      setTokens(wallet.myCryptoWallet);
    }
  }, [currentUserLoading, currentUserData, setAddress]);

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
                  gap: "1rem",
                  padding: "1rem 0",
                }}
              >
                <Box>
                  <GraphValues
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 2,
                      mt: 3,
                      // gap: "10px",
                      width: "100%",
                    }}
                  >
                    <GraphValue>{selectAssetTitle}</GraphValue>
                    <FlexColumnItems>
                      {tokens.length > 0 && (
                        <select
                          id="select-items"
                          value={selectAsset}
                          onChange={handleAssetChange}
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
                            padding: "10px 5rem",
                          }}
                        >
                          {tokens.map((option) => (
                            <option key={option.address} value={option.address}>
                              {option.symbol}
                            </option>
                          ))}
                        </select>
                      )}
                    </FlexColumnItems>
                  </GraphValues>

                  <label
                    style={{
                      marginTop: "3rem",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    {AddressLabel}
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
                      placeholder={AddressLabel}
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      type="text"
                      sx={{
                        ".MuiInputBase-root": {
                          borderTopRightRadius: "0px !important",
                          borderBottomRightRadius: "0px !important",
                          height: "calc(100% + 1px) !important",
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
                <Box>
                  <label
                    style={{
                      margin: "2rem 0",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    Amount ({selectedCurrency || "USD"})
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
                      placeholder="500"
                      value={Amount}
                      onChange={(e) => setAmount(e.target.value)}
                      type="number"
                      sx={{
                        ".MuiInputBase-root": {
                          borderTopRightRadius: "0px !important",
                          borderBottomRightRadius: "0px !important",
                          height: "calc(100% + 1px) !important",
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
                onClick={() => SendAmount()}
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

export default WithdrawModal;
