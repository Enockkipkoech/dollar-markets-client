import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import { Box } from "@mui/material";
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
import Image from "next/image";
import toast from "react-hot-toast";

import { COPY_THE_TRADER_MUTATION } from "@/queries/payment";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useMutation, useQuery } from "@apollo/client";
import { RandomAvatar } from "react-random-avatars";
import { formattedNumber } from "@/utils";

const TraderSingle = () => {
  const [amount, setAmount] = useState("");
  const [traderId, setTraderId] = useState("");
  const [isTraderCopied, setIsTraderCopied] = useState(false);
  const [selectedItem, setSelectedItem] = useState("1");
  const [type, setType] = useState("crypto");
  const [selectLeverage, setLeverage] = useState("1");
  const [selectLock, setLock] = useState("2");

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  const [
    copyTheTrader,
    { loading: copyTheTraderLoading, error: copyTheTraderError },
  ] = useMutation(COPY_THE_TRADER_MUTATION);

  console.log("traderData", traderData);

  const shapeStyles = { bgcolor: "primary.main", width: 40, height: 40 };
  const shapeCircleStyles = { borderRadius: "50%" };
  const rectangle = <Box component="span" sx={shapeStyles} />;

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
    console.log("Choose the asset to trade with: ", event.target.value);
    setSelectedItem(event.target.value);
  };

  const handleLeverageChange = (event) => {
    setLeverage(event.target.value);
  };

  const handleLockChange = (event) => {
    setLock(event.target.value);
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleCopyButtonClick = async () => {
    if (!selectedItem) {
      toast.error("Please select an item to copy.");
      return;
    }
    if (!selectLeverage) {
      toast.error("Please select desired leverage.");
      return;
    }
    if (!selectLock) {
      toast.error("Please select lock period.");
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }

    //  submit the form to backend  and then redirect the user with the trader

    console.log("Trader: ", selectLeverage, selectLock, amount);
    try {
      const response = await copyTheTrader({
        variables: {
          data: {
            traderId: traderData.id,
            leverage: selectLeverage,
            token: `0x55d398326f99059fF775485246999027B3197955`, // BUSDT
            period: selectLock,
            amount: amount,
            copyType: type ? type : "crypto",
          },
        },
      });
      response.data;
      const notify = () =>
        toast.success(response.data.authVerify.msg || "Successfully copied");
      notify();

      setIsTraderCopied(true);
      const queryString = `?trader=${encodeURIComponent(
        JSON.stringify(traderData)
      )}&amount=${encodeURIComponent(amount)}&selectedItem=${encodeURIComponent(
        selectedItem
      )}&selectLeverage=${encodeURIComponent(
        selectLeverage
      )}&selectLock=${encodeURIComponent(selectLock)}`;
      router.push(`/copytrading/receiptTrade${queryString}`);
    } catch (error) {
      toast.error(
        copyTheTraderError?.message
          ? copyTheTraderError?.message
          : "nsufficient balance. Please try again later"
      );
    }
  };

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper
        sx={{
          padding: "10px 25x",
          position: "relative",
          width: "100%",
          height: "100vh",
        }}
      >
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
            sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
          >
            <FlexRowItems>
              <CardProfile>
                <RandomAvatar size={60} name={traderData.name!} />
                {/* <Image
                  src={traderData?.photo}
                  height={100}
                  width={100}
                  alt="profile"
                  loading="lazy"
                /> */}
              </CardProfile>
              <FlexColumnItems sx={{ gap: "3px", ml: "10px" }}>
                <FlexRowItems>
                  <ProSubTitle>{traderData?.name}</ProSubTitle>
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
              <ProSubTitle sx={{}}>Total Vol. Traded</ProSubTitle>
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
                  Choose What you want to trade with
                </label>
                <select
                  id="type-select"
                  value={type}
                  onChange={(e) => {
                    console.log("type: ", e.target.value);
                    setType(e.target.value);
                  }}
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
                  <option>Choose what To Trade With</option>
                  <option value="crypto">Crypto</option>
                  <option value="forex">Forex</option>
                </select>
              </FlexColumnItems>
            </FlexRowItems>
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "2rem",
                alignItems: "center",
              }}
            >
              <GraphRate>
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
                      <option value="1" disabled id="options">
                        Trade 1 of 1
                      </option>
                      <option value="3" id="options">
                        5
                      </option>
                      <option value="5X" id="options">
                        5X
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
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "12px",
                    color: "#28A470",
                    fontFamily: "DM Sans",
                  }}
                >
                  {formattedNumber(traderData?.winPercentage)}%
                </span>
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
                  <option value="1x" id="options">
                    Trade 1 for 1
                  </option>
                  <option value="3x" id="options">
                    3x
                  </option>
                  <option value="5x" id="options">
                    5x
                  </option>
                </select>
              </FlexColumnItems>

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
              </FlexColumnItems>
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
                  Max. 300,000 USDT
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
                    border: "none",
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

            <BlueButton
              sx={{
                position: "fixed",
                bottom: "calc(57px + 10px)",
                left: "50%",
                transform: "translateX(-50%)",
                background: "#D6FC3E",
                color: "#000",
                fontFamily: "DM Sans",
              }}
              onClick={handleCopyButtonClick}
              // disabled={!amount || parseFloat(amount) <= 0}
            >
              {isTraderCopied ? "Already Copied" : "Copy Now"}
            </BlueButton>
          </Box>
        </TraderSinglePermance>
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default TraderSingle;
