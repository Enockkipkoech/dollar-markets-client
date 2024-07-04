import DefaultLayout from "@/components/layouts";
import OptOutModal from "@/components/modals/optOutModal";
import { useAuth } from "@/context/AuthProvider";
import { GET_FIAT_WALLET_QUERY, WALLET_BALANCE } from "@/queries/payment";
import { RedButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  CardProfile,
  CardValue,
  GraphRate,
  GraphValue,
  GraphValues,
  ProSubTitle,
} from "@/styles/proTaders-styles";
import {
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import { useQuery } from "@apollo/client";
import { Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
// import TextLoop from "react-text-loop";

const ReceiptTrade = () => {
  const [openOptOutModal, setOpenOptOutModal] = useState(false);
  const [selectLeverage, setLeverage] = useState("");
  const [showRedButton, setShowRedButton] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const items = ["First item", "Second item"];

  const { user } = useAuth();

  const router = useRouter();
  const { trader, selectedItem, selectLock, amount } = router.query;

  const traderData = trader ? JSON.parse(trader as string) : null;

  const toggleOptOutModal = () => {
    setOpenOptOutModal((prev) => !prev);
  };

  const lockPeriodInDays =
    typeof selectLock === "string" ? parseInt(selectLock) : 0;
  const lockPeriodInSeconds = lockPeriodInDays * 24 * 60 * 60;

  const {
    error: walletBalanceError,
    data: walletBalance,
    refetch: refetchWalletBalance,
  } = useQuery(WALLET_BALANCE);

  const handleLeverageChange = (event) => {
    setLeverage(event.target.value);
  };

  useEffect(() => {
    const storedTimeRemaining = localStorage.getItem("countdownTime");

    if (storedTimeRemaining) {
      setTimeRemaining(parseInt(storedTimeRemaining, 10));
    } else {
      setTimeRemaining(lockPeriodInSeconds);
      localStorage.setItem("countdownTime", lockPeriodInSeconds.toString());
    }

    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prevTime) => {
          if (prevTime <= 0) {
            clearInterval(timer);
            setShowRedButton(true); // Only show the button when countdown finishes
            localStorage.removeItem("countdownTime");
            return 0;
          }
          const newTime = prevTime - 1;
          localStorage.setItem("countdownTime", newTime.toString());
          return newTime;
        });
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setShowRedButton(false); // Initially hide the button if there's no countdown
    }
  }, [lockPeriodInSeconds]);
  // Function to format the time remaining into days, hours, minutes, and seconds
  const formatTime = (seconds) => {
    if (seconds <= 0) {
      return "Expired";
    }

    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const remainingSeconds = seconds % 60;

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m ${remainingSeconds}s`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m ${remainingSeconds}s`;
    } else {
      return `${minutes}m ${remainingSeconds}s`;
    }
  };

  const calculateAvailableBalance = () => {
    const aum = walletBalance?.fiatWallet?.balance || 0;
    const utilizedAmount = typeof amount === "string" ? parseFloat(amount) : 0;
    return aum - utilizedAmount;
  };

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper
        sx={{
          position: "relative",
          height: "100%",
          padding: "0 0 2rem 0",
        }}
      >
        <ProTraderCard>
          <Box
            className="trader"
            sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
          >
            <FlexRowItems>
              <CardProfile>
                <Image
                  src="/userProfile.png"
                  height={100}
                  width={100}
                  alt="profile"
                  loading="lazy"
                />
              </CardProfile>
              <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                <FlexRowItems>
                  <ProSubTitle>{user?.username || "Max"}</ProSubTitle>
                </FlexRowItems>
                <CardValue>
                  <Box
                    sx={{
                      color: "#575B66",
                      fontWeight: 400,
                      fontSize: "12px",
                    }}
                  >
                    9&#xa0;Followers
                  </Box>{" "}
                </CardValue>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                flexDirection: "column",
                alignItems: "center",
                gap: "5px",
                fontFamily: "DM Sans",
              }}
            >
              <ProSubTitle sx={{ justifyContent: "flex-end" }}>AUM</ProSubTitle>
              <Box
                sx={{
                  color: "#575B66",
                  fontWeight: 700,
                  fontSize: "12px",
                  fontFamily: "DM Sans",
                }}
              >
                {walletBalance?.fiatWallet?.balance} USD
              </Box>
            </FlexRowItems>
          </Box>
        </ProTraderCard>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "5px",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontWeight: "400",
                fontSize: "12px",
                color: "#575B66",
                fontFamily: "DM Sans",
              }}
            >
              Active Pools
            </span>
            <span
              style={{
                background: "#232329",
                color: "#585858",
                fontSize: "9px",
                padding: "3px 1rem",
                borderRadius: "3px",
              }}
            >
              1
            </span>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "5px",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontWeight: "400",
                fontSize: "12px",
                color: "#575B66",
                fontFamily: "DM Sans",
              }}
            >
              Active Trades
            </span>
            <span
              style={{
                background: "#232329",
                color: "#585858",
                fontSize: "9px",
                padding: "3px 1rem",
                borderRadius: "3px",
                fontFamily: "DM Sans",
              }}
            >
              1 UNI/USDT
            </span>
          </Box>
        </Box>

        <Box>
          <FlexRowItems
            sx={{
              justifyContent: "space-between",
              mt: "20px",
              alignItems: "center",
            }}
          >
            <GraphRate>
              <GraphValues>
                <GraphValue>Returns</GraphValue>
                <FlexColumnItems>
                  <select
                    id="select-items"
                    value={selectLeverage}
                    onChange={handleLeverageChange}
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
                    }}
                  >
                    <option value="" disabled id="options">
                      90 days
                    </option>
                    <option value="1x" id="options">
                      1x
                    </option>
                    <option value="3x" id="options">
                      3x
                    </option>
                    <option value="5x" id="options">
                      5x
                    </option>
                  </select>
                </FlexColumnItems>
              </GraphValues>
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: "16px",
                  padding: "2px 3px",
                  color: "#28A470",
                  fontFamily: "DM Sans",
                }}
              >
                +100(0.3%)
              </Box>
            </GraphRate>

            <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
              <CardValue>
                <Box
                  sx={{ color: "#575B66", fontWeight: 400, fontSize: "12px" }}
                >
                  Unrealized PNL
                </Box>{" "}
              </CardValue>
              <span
                style={{
                  fontWeight: "700",
                  fontSize: "12px",
                  color: "#28A470",
                }}
              >
                37 USD
              </span>
            </FlexColumnItems>
          </FlexRowItems>
        </Box>

        <TraderSinglePermance sx={{ pt: "1rem" }}>
          <Box className="Perfomance">
            <h1
              style={{
                fontSize: "18px",
                color: "#fff",
                fontWeight: "400",
                fontFamily: "DM Sans",
              }}
            >
              Account
            </h1>
            <Box>
              <FlexRowItems
                sx={{
                  justifyContent: "space-between",
                  mt: "20px",
                  alignItems: "center",
                }}
              >
                <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-start" }}>
                  <CardValue>
                    <Box
                      sx={{
                        color: "#575B66",
                        fontWeight: 400,
                        fontSize: "12px",
                      }}
                    >
                      Available Balance
                    </Box>{" "}
                  </CardValue>
                  <span
                    style={{
                      fontWeight: "700",
                      fontSize: "12px",
                      color: "#28A470",
                    }}
                  >
                    {calculateAvailableBalance()} USD
                  </span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                  <CardValue>
                    <Box
                      sx={{
                        color: "#575B66",
                        fontWeight: 400,
                        fontSize: "12px",
                      }}
                    >
                      Amount Utilized
                    </Box>{" "}
                  </CardValue>
                  <span
                    style={{
                      fontWeight: "700",
                      fontSize: "12px",
                      color: "#28A470",
                    }}
                  >
                    {amount} USD
                  </span>
                </FlexColumnItems>
              </FlexRowItems>
            </Box>

            <Box>
              <FlexRowItems
                sx={{
                  justifyContent: "space-between",
                  mt: "20px",
                  alignItems: "center",
                }}
              >
                <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-start" }}>
                  <CardValue>
                    <Box
                      sx={{
                        color: "#575B66",
                        fontWeight: 400,
                        fontSize: "12px",
                      }}
                    >
                      Ends In
                    </Box>{" "}
                  </CardValue>
                  <span
                    style={{
                      fontWeight: "400",
                      fontSize: "12px",
                      color: "#575B66",
                      background: "#232329",
                      padding: "6px 4px 6px 4px",
                      borderRadius: "3px",
                    }}
                  >
                    {formatTime(timeRemaining)}
                  </span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                  <CardValue>
                    <Box
                      sx={{
                        color: "#575B66",
                        fontWeight: 400,
                        fontSize: "12px",
                      }}
                    >
                      Return (%)
                    </Box>{" "}
                  </CardValue>
                  <span
                    style={{
                      fontWeight: "700",
                      fontSize: "12px",
                      color: "#28A470",
                    }}
                  >
                    10
                  </span>
                </FlexColumnItems>
              </FlexRowItems>
            </Box>
          </Box>
        </TraderSinglePermance>

        {showRedButton && timeRemaining <= 0 && (
          <RedButton
            sx={{
              position: "fixed",
              bottom: "calc(57px + 10px)",
              width: "90%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
            onClick={toggleOptOutModal}
          >
            Opt Out
          </RedButton>
        )}

        {openOptOutModal && (
          <OptOutModal
            onClose={() => setOpenOptOutModal(false)}
            optOutMessage="You are initiating to cancel copy trading"
          />
        )}
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default ReceiptTrade;
