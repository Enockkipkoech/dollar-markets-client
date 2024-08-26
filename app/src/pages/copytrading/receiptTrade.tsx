import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import OptOutModal from "@/components/modals/optOutModal";
import { useAuth } from "@/context/AuthProvider";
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
import withAuth from "@/wraps/withAuth";
import { CRYPTO_WALLET } from "@/queries/explore";
// import TextLoop from "react-text-loop";

// Import avatar images
import Avatar1 from "./../../../public/nav/Avatar1.svg";
import Avatar2 from "./../../../public/nav/Avatar2.svg";
import Avatar3 from "./../../../public/nav/Avatar3.svg";
import Avatar4 from "./../../../public/nav/Avatar4.svg";
import Avatar5 from "./../../../public/nav/Avatar5.svg";


const ReceiptTrade = () => {
  const [openOptOutModal, setOpenOptOutModal] = useState(false);
  const [selectLeverage, setLeverage] = useState("");
  const [showRedButton, setShowRedButton] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [balance, setBalance] = useState(0);

  const items = ["First item", "Second item"];

  const { user } = useAuth();

  console.log("user", user?.photo);

  const router = useRouter();
  const { trader, selectedItem, selectLock, amount } = router.query;

  const traderData = trader ? JSON.parse(trader as string) : null;

  const toggleOptOutModal = () => {
    setOpenOptOutModal((prev) => !prev);
  };

  const lockPeriodInDays =
    typeof selectLock === "string" ? parseInt(selectLock) : 0;
  const lockPeriodInSeconds = lockPeriodInDays * 24 * 60 * 60;

  const { data: wallet } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    let balance = 0;
    if (wallet) {
      wallet.myCryptoWallet.forEach((item: any) => {
        balance += Number(item.amountInUsd);
      });

      const truncatedBalance = Number(balance.toFixed(2));

      setBalance(truncatedBalance);
    }
  }, [wallet]);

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
            setShowRedButton(true);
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
      setShowRedButton(false);
    }
  }, [timeRemaining, lockPeriodInSeconds]);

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
    const aum = balance || 0;
    const utilizedAmount = typeof amount === "string" ? parseFloat(amount) : 0;
    return aum - utilizedAmount;
  };

  // Map user photo value to the correct avatar
  const getAvatarImage = (val) => {
    switch (val) {
      case 1:
        return Avatar1;
      case 2:
        return Avatar2;
      case 3:
        return Avatar3;
      case 4:
        return Avatar4;
      case 5:
        return Avatar5;
      default:
        return Avatar1;
    }
  };

  // Determine the profile image source
  const imageSrc =
    user?.photo && !user.photo.includes("avatar")
      ? getAvatarImage(Number(user.photo))
      : Avatar1;

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper
        sx={{
          position: "relative",
          height: "100%",
          padding: "1.2rem 0 2rem 0",
        }}
      >
        <ProTraderCard>
          <Box
            className="trader"
            sx={{
              minHeight: "32px",
              padding: "0 10px 8px 10px !important",
            }}
          >
            <FlexRowItems sx={{ display: "flex", gap: "10px" }}>
              {/* <CardProfile > */}
                <Image
                  src={imageSrc}
                  height={300}
                  width={250}
                  alt="profile"
                  loading="lazy"
                  style={{ border: "1px solid #D6FC3E"}}
                />
              {/* </CardProfile> */}
              <FlexColumnItems>
                <FlexRowItems>
                  <ProSubTitle
                    sx={{ textTransform: "capitalize", paddingTop: "5px" }}
                  >
                    {user?.username}
                  </ProSubTitle>
                </FlexRowItems>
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
              <ProSubTitle sx={{ justifyContent: "flex-end" }}>
                My Assets
              </ProSubTitle>
              <Box
                sx={{
                  color: "#575B66",
                  fontWeight: 700,
                  fontSize: "12px",
                  fontFamily: "DM Sans",
                }}
              >
                {balance || 0.0} USD
              </Box>
            </FlexRowItems>
          </Box>
        </ProTraderCard>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            width: "100%",
            mt: "1.8rem",
            mb: "1rem",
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
        </Box>

        <Box>
          <FlexRowItems
            sx={{
              justifyContent: "space-between",
              mt: "20px",
              alignItems: "start",
            }}
          >
            <GraphRate
              sx={{
                display: "flex",
                fontWeight: 700,
                fontSize: "16px",
                padding: "2px 3px",
                color: "#28A470",
                fontFamily: "DM Sans",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <GraphValues>
                <GraphValue>Gain/Loss</GraphValue>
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
                      fontFamily: "DM Sans",
                    }}
                  >
                    <option value="90 days" disabled id="options">
                      90 days
                    </option>
                    <option value="60 days" id="options">
                      60 days
                    </option>
                    <option value="30 days" id="options">
                      30 days
                    </option>
                  </select>
                </FlexColumnItems>
              </GraphValues>
              <Box
                sx={{
                  display: "flex",
                  fontWeight: 700,
                  fontSize: "12px",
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
                  Unrealized Profit/Loss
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
                  justifyContent: "center",
                  mt: "3rem",
                  alignItems: "center",
                }}
              >
                <FlexColumnItems
                  sx={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "center",
                  }}
                >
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
                      padding: "6px",
                      borderRadius: "3px",
                    }}
                  >
                    {formatTime(timeRemaining)}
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

export default withAuth(ReceiptTrade);
