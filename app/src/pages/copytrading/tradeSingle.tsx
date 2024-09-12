import React, { useContext, useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CardProfile,
  CardValue,
  GraphRate,
  GraphValue,
  GraphValues,
  ProSubTitle,
} from "@/styles/proTaders-styles";
import toast from "react-hot-toast";

import { COPY_THE_TRADER_MUTATION } from "@/queries/payment";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useMutation, useQuery } from "@apollo/client";
import { RandomAvatar } from "react-random-avatars";
import { formattedNumber } from "@/utils";
import withAuth from "@/wraps/withAuth";
import { LoadingContext } from "@/context/LoadingProvider";

const TraderSingle = () => {
  const [amount, setAmount] = useState("");
  const [traderId, setTraderId] = useState("");
  const [isTraderCopied, setIsTraderCopied] = useState(false);
  const [selectedItem, setSelectedItem] = useState("1");
  const [type, setType] = useState("crypto");
  const [selectLeverage, setLeverage] = useState("1");
  const [selectLock, setLock] = useState("2");
  const [isClicked, setIsClicked] = useState(false);
  const [openDisclaimerModal, setOpenDisclaimerModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);
  const [copyTradingChecked, setCopyTradingChecked] = useState(false);
  const [showBlur, setShowBlur] = useState(false);
  const [redirectToReceiptTrade, setRedirectToReceiptTrade] = useState(false);
  const [openTermsModal, setOpenTermsModal] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  const [
    copyTheTrader,
    { loading: copyTheTraderLoading, error: copyTheTraderError },
  ] = useMutation(COPY_THE_TRADER_MUTATION);

  const shapeStyles = { bgcolor: "primary.main", width: 40, height: 40 };
  const shapeCircleStyles = { borderRadius: "50%" };
  const rectangle = <Box component="span" sx={shapeStyles} />;

  const { setLoading, loading } = useContext(LoadingContext);

  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (!traderData) {
      setTraderId(traderData.id);
    }
  }, [traderData]);

  const {
    loading: walletLoading,
    error,
    data: tokens,
    refetch: refetchWallet,
  } = useQuery(CRYPTO_WALLET);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSelectChange = (event) => {
    setSelectedItem(event.target.value);
  };

  const handleLeverageChange = (event) => {
    console.log("Leverage: ", event.target.value);
    setLeverage(event.target.value);
  };

  const handleLockChange = (event) => {
    setLock(event.target.value);
  };

  const handleAmountChange = (event) => {
    setAmount(event.target.value);
  };

  const getInputBorderColor = () => {
    const value: number = parseFloat(amount);
    if (amount === "") return "transparent";
    else isNaN(value) || value > 0;
    return "yellow";
  };

  const handleOpenDisclaimerModal = () => {
    setOpenDisclaimerModal(true);
  };

  const handleCloseDisclaimerModal = () => {
    setOpenDisclaimerModal(false);
  };

  const handleCloseSuccessModal = () => {
    setOpenSuccessModal(false);
    setShowBlur(false);
    if (redirectToReceiptTrade) {
      redirectToReceiptTradePage();
    }
  };

  const isFormValid = () => {
    const amountValue = parseFloat(amount);
    return (
      selectedItem &&
      selectLeverage &&
      selectLock &&
      amountValue > 0 &&
      termsChecked &&
      copyTradingChecked
    );
  };

  const redirectToReceiptTradePage = () => {
    const queryString = `?trader=${encodeURIComponent(
      JSON.stringify(traderData)
    )}&amount=${encodeURIComponent(amount)}&selectedItem=${encodeURIComponent(
      selectedItem
    )}&selectLeverage=${encodeURIComponent(
      selectLeverage
    )}&selectLock=${encodeURIComponent(selectLock)}`;
    router.push(`/copytrading/receiptTrade${queryString}`);
  };

  const handleConfirmDisclaimer = async () => {
    setIsClicked(true);
    if (!isFormValid()) {
      toast.error("Please fill all fields correctly.");
      setIsClicked(false);
      return;
    }

    setShowBlur(true);

    try {
      const response = await copyTheTrader({
        variables: {
          data: {
            traderId: traderData.id,
            leverage: selectLeverage,
            token: `0x55d398326f99059fF775485246999027B3197955`, // BUSDT
            period: selectLock,
            amount: amount,
            copyType: type || "crypto",
          },
        },
      });

      // Show success toast
      toast.success(
        response.data.copyTheTrader?.message || "Successfully copied the trader"
      );

      setIsTraderCopied(true);
      setOpenSuccessModal(true);
      setRedirectToReceiptTrade(true);
    } catch (error) {
      console.log("Error: ", error);
      toast.error(
        copyTheTraderError?.message ||
          "Insufficient balance. Please try again later"
      );
      router.back();
    } finally {
      setIsClicked(false);
      setLoading(false);
    }
  };

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper
        sx={{
          padding: "10px 25x",
          width: "100%",
          height: "auto",
        }}
      >
        {showBlur && (
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              backdropFilter: "blur(8px)",
              zIndex: 1000,
            }}
          />
        )}
        <Box
          sx={{
            display: "flex",
            width: "100%",
            alignItems: "flex-start",
            fontSize: "18px",
            fontWeight: 400,
            paddingBottom: "2rem",
            color: "#fff",
            fontFamily: "DM Sans",
          }}
        >
          Copy Settings
        </Box>
        <ProTraderCard>
          <Box
            className="trader"
            sx={{
              minHeight: "32px",
              padding: "0 10px 8px 10px !important",
            }}
          >
            <FlexRowItems>
              <CardProfile>
                <RandomAvatar size={60} name={traderData.name!} />
              </CardProfile>
              <FlexColumnItems sx={{ gap: "3px", ml: "10px" }}>
                <FlexRowItems>
                  <ProSubTitle sx={{ textTransform: "capitalize" }}>
                    {traderData?.name}
                  </ProSubTitle>
                  {isTraderCopied && (
                    <span
                      className="gray-tag-box"
                      style={{
                        fontSize: "9px",
                        color: "#585858",
                        marginLeft: "6px",
                      }}
                    >
                      Copied
                    </span>
                  )}
                </FlexRowItems>
                <CardValue>
                  <Box
                    sx={{ color: "#575B66", fontWeight: 400, fontSize: "12px" }}
                  >
                    {traderData?.followers}&#xa0;Followers
                  </Box>{" "}
                </CardValue>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: "3px",
              }}
            >
              <ProSubTitle>Total Vol. Traded</ProSubTitle>
              <Box
                sx={{
                  color: "#575B66",
                  fontWeight: 400,
                  fontSize: "12px",
                  fontFamily: "DM Sans",
                }}
              >
                {formattedNumber(traderData?.avgVolume)}
              </Box>
            </FlexRowItems>
          </Box>
        </ProTraderCard>
        <TraderSinglePermance>
          <Box className="Perfomance">
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <FlexColumnItems sx={{ width: "100%" }}>
                <label
                  htmlFor="crypto-input"
                  style={{
                    fontSize: "12px",
                    padding: "3px",
                    color: "#575B66",
                    display: "flex",
                    lineHeight: "21px",
                    fontWeight: "400",
                    fontFamily: "DM Sans",
                  }}
                ></label>
                <input
                  id="crypto-input"
                  type="text"
                  value={type}
                  readOnly
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#1E1E24",
                    padding: "12px",
                    marginTop: "2px",
                    color: "#575B66",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    backgroundColor: "#1E1E24",
                    fontFamily: "DM Sans",
                  }}
                />
              </FlexColumnItems>
            </FlexRowItems>
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "2rem",
              }}
            >
              <GraphRate>
                <GraphValues>
                  <GraphValue sx={{ padding: "0" }}>Gain/Loss</GraphValue>
                </GraphValues>
                <Box
                  sx={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#28A470",
                    fontFamily: "DM Sans",
                  }}
                >
                  {formattedNumber(traderData?.gross)}
                </Box>
              </GraphRate>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <CardValue>
                  <Box
                    sx={{
                      color: "#575B66",
                      fontWeight: 400,
                      fontSize: "12px",
                      fontFamily: "DM Sans",
                    }}
                  >
                    Win Rate
                  </Box>{" "}
                </CardValue>
                <Box
                  sx={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#28A470",
                    fontFamily: "DM Sans",
                  }}
                >
                  {formattedNumber(traderData?.winPercentage)}%
                </Box>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                justifyContent: "center",
                mt: "2rem",
                width: "100%",
                flexDirection: "column",
                gap: "1.6rem",
              }}
            >
              <FlexColumnItems>
                <label
                  htmlFor="select-items"
                  style={{
                    fontSize: "12px",
                    padding: "3px",
                    color: "#575B66",
                    display: "flex",
                    lineHeight: "21px",
                    fontWeight: "400",
                    fontFamily: "DM Sans",
                  }}
                >
                  Select Desired Leverage
                </label>
                <select
                  id="select-items"
                  value={selectLeverage}
                  onChange={handleLeverageChange}
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#1E1E24",
                    padding: "12px",
                    marginTop: "2px",
                    color: "#575B66",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    appearance: "none",
                    paddingRight: "30px",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`, // Custom arrow icon
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 8px top 50%",
                    backgroundColor: "#1E1E24",
                    fontFamily: "DM Sans",
                  }}
                >
                  <option value="1" id="options">
                    Trade 1 for 1
                  </option>
                  <option value="3" id="options">
                    3x
                  </option>
                  <option value="5" id="options">
                    5x
                  </option>
                </select>
              </FlexColumnItems>

              {/* Lock time period suggested to be removed
              <FlexColumnItems sx={{}}>
                <label
                  htmlFor="select-items"
                  style={{
                    fontSize: "12px",
                    padding: "3px",
                    color: "#575B66",
                    display: "flex",
                    lineHeight: "21px",
                    fontWeight: "400",
                    fontFamily: "DM Sans",
                  }}
                >
                  Select Lock Period
                </label>
                <select
                  id="select-items"
                  value={selectLock}
                  onChange={handleLockChange}
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    background: "#1E1E24",
                    padding: "12px",
                    marginTop: "2px",
                    color: "#575B66",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    appearance: "none",
                    paddingRight: "30px",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`, // Custom arrow icon
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 8px top 50%",
                    backgroundColor: "#1E1E24",
                    fontFamily: "DM Sans",
                  }}
                >
                  <option
                    value="1"
                    className="coming-soon"
                    // disabled={true}
                    style={{ position: "relative" }}
                  >
                    1 minute
                  </option>
                  <option
                    value="1"
                    className="coming-soon"
                    disabled={true}
                    style={{ position: "relative" }}
                  >
                    1 Day Coming Soon
                  </option>
                  <option value="2" id="options">
                    2 Days
                  </option>
                  <option value="5" id="options">
                    5 Days
                  </option>
                  <option value="10" id="options">
                    10 Days
                  </option>
                  <option
                    value="30"
                    className="coming-soon"
                    disabled={true}
                    style={{ position: "relative" }}
                  >
                    30 Days Coming Soon
                  </option>
                </select>
              </FlexColumnItems> */}
              <FlexColumnItems>
                <label
                  htmlFor="input-items"
                  style={{
                    fontSize: "12px",
                    padding: "3px",
                    color: "#575B66",
                    display: "flex",
                    lineHeight: "21px",
                    fontWeight: "400",
                    fontFamily: "DM Sans",
                  }}
                >
                  Min. 35 USD
                </label>
                <input
                  id="input-items"
                  type="text"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder="0.00"
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: `2px solid ${getInputBorderColor()}`,
                    padding: "12px",
                    marginTop: "2px",
                    background: "#1E1E24",
                    color: "#585858",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    width: "100%",
                    fontFamily: "DM Sans",
                  }}
                />
              </FlexColumnItems>
            </FlexRowItems>
          </Box>
          <Box
            sx={{
              margin: "1rem 0 3rem 0",
            }}
          >
            <Box sx={{ padding: "10px 0 10px 10px" }}>
              <FlexColumnItems>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={copyTradingChecked}
                      onChange={(e) => setCopyTradingChecked(e.target.checked)}
                      sx={{
                        "& .MuiSvgIcon-root": {
                          fontSize: 20,
                          color: "#D6FC3E",
                        },
                        "&.Mui-checked": {
                          color: "primary.main",
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#575B66",
                        fontFamily: "DM Sans",
                      }}
                    >
                      I agree to the DollarsApp profit sharing of 10%
                    </Typography>
                  }
                />

                <FormControlLabel
                  control={
                    <Checkbox
                      checked={termsChecked}
                      onChange={(e) => setTermsChecked(e.target.checked)}
                      sx={{
                        "& .MuiSvgIcon-root": {
                          fontSize: 20,
                          color: "#D6FC3E",
                        },
                        "&.Mui-checked": {
                          color: "primary.main",
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#575B66",
                        fontFamily: "DM Sans",
                      }}
                    >
                      I have read and agree to the DollarsApp &nbsp;
                      <span
                        onClick={() => setOpenTermsModal(true)}
                        style={{
                          color: "#1E90FF",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        Terms and Conditions
                      </span>
                    </Typography>
                  }
                />
              </FlexColumnItems>

              <Dialog
                open={openTermsModal}
                onClose={() => setOpenTermsModal(false)}
                sx={{
                  maxWidth: "400px",
                  mx: "auto",
                  overflowY: "auto",
                  my: "4rem",
                }}
              >
                <DialogTitle sx={{ fontFamily: "DM Sans", fontWeight: 900 }}>
                  Copy Trading Terms of Use
                </DialogTitle>
                <DialogContent>
                  <Typography
                    sx={{ fontFamily: "DM Sans", paddingBottom: "1rem" }}
                  >
                    Investing in copy trading is highly risky and can result in
                    significant profits or losses. Please be aware that in the
                    event of extreme market volatility, there is a possibility
                    that all the margin balance in your copy trading wallet
                    could be liquidated.
                  </Typography>
                  <Typography
                    sx={{ fontFamily: "DM Sans", paddingBottom: "1rem" }}
                  >
                    Please note the following:
                  </Typography>
                  <Box sx={{ padding: "10px 0 0 1rem" }}>
                    <ol
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        fontFamily: "DM Sans",
                      }}
                    >
                      <li>
                        Once a portfolio is created, assets will be
                        automatically transferred from your DollarsApp copy
                        trading account to your Lead Trader's account.
                      </li>
                      <li>
                        Assets cannot be transferred at any time while the
                        portfolio is active. Once the portfolio has ended, the
                        remaining assets will automatically return to your
                        DollarsApp copy trading account.
                      </li>
                      <li>I agree to the DollarsApp profit sharing of 10%</li>
                    </ol>
                  </Box>
                </DialogContent>
                <DialogActions>
                  <Button
                    onClick={() => setOpenTermsModal(false)}
                    sx={{
                      fontFamily: "DM Sans",
                      borderRadius: "14px",
                      background: "#D6FC3E",
                      color: "#000",
                    }}
                  >
                    Close
                  </Button>
                </DialogActions>
              </Dialog>
            </Box>

            <Box
              sx={{
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "14px",
                fontFamily: "DM Sans",
              }}
            >
              <BlueButton
                onClick={handleConfirmDisclaimer}
                disabled={!isFormValid()}
                sx={{
                  width: "100%",
                  marginTop: "20px",
                  backgroundColor: "#D6FC3E",
                  color: "#000",
                  "&:disabled": {
                    backgroundColor: "#D6FC3E",
                    color: "gray",
                  },

                  fontFamily: "DM Sans",
                }}
              >
                Confirm
              </BlueButton>
            </Box>
          </Box>
        </TraderSinglePermance>

        {/* Success Modal */}
        {openSuccessModal && (
          <Box
            sx={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "90%",
              maxWidth: "500px",
              padding: "20px",
              backgroundColor: "#1E1E24",
              borderRadius: "8px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              zIndex: 1300,
            }}
          >
            <Typography>Summary</Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                marginTop: "2rem",
                gap: "2rem",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <GraphValues>
                    <GraphValue>Amount Utilized</GraphValue>
                  </GraphValues>
                  <Typography
                    sx={{
                      color: "#28A470",
                      fontWeight: 700,
                      fontSize: "16px",
                      padding: "2px 3px",
                      fontFamily: "DM Sans",
                    }}
                  >
                    {amount}
                  </Typography>
                </Box>
                <Box>
                  <GraphValues>
                    <GraphValue>Profit Sharing</GraphValue>
                  </GraphValues>
                  <Typography
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      color: "#28A470",
                      fontWeight: 700,
                      fontSize: "16px",
                      padding: "2px 3px",
                      fontFamily: "DM Sans",
                    }}
                  >
                    10%
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <GraphValues>
                    <GraphValue>Lock Days</GraphValue>
                  </GraphValues>
                  <Typography
                    sx={{
                      color: "#28A470",
                      fontWeight: 700,
                      fontSize: "16px",
                      padding: "2px 3px",
                      fontFamily: "DM Sans",
                    }}
                  >
                    {selectLock}
                  </Typography>
                </Box>
                <Box>
                  <GraphValues>
                    <GraphValue>Leverage</GraphValue>
                  </GraphValues>
                  <Typography
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      color: "#28A470",
                      fontWeight: 700,
                      fontSize: "16px",
                      padding: "2px 3px",
                      fontFamily: "DM Sans",
                    }}
                  >
                    {selectLeverage}x
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                marginTop: "20px",
                flexDirection: "column",
              }}
            >
              <BlueButton
                disabled={!isFormValid()}
                onClick={redirectToReceiptTradePage}
                sx={{
                  width: "100%",
                  marginTop: "20px",
                  backgroundColor: "#D6FC3E",
                  color: "#000",
                  fontFamily: "DM Sans",
                }}
              >
                Finish
              </BlueButton>

              <BlueButton
                onClick={handleCloseSuccessModal}
                sx={{
                  width: "100%",
                  marginTop: "20px",
                  backgroundColor: "#1018280D",
                  color: "#575B66",
                  fontFamily: "DM Sans",
                }}
              >
                Cancel
              </BlueButton>
            </Box>
          </Box>
        )}
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default withAuth(TraderSingle);
