import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  Drawdown,
  DrawdropTitle,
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

const TraderSingle = () => {
  const [currency, setCurrency] = useState("USDT");
  const [amount, setAmount] = useState("");

  const [isTraderCopied, setIsTraderCopied] = useState(false);

  const [selectedItem, setSelectedItem] = useState("");
  const [selectLeverage, setLeverage] = useState("");
  const [selectLock, setLock] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  const randomWinRate = Math.random() * (84 - 77) + 77;

  const truncatedWinRate = Math.floor(randomWinRate * 100) / 100;

  const winRatePercentage = `${truncatedWinRate.toFixed(2)}%`;

  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSelectChange = (event) => {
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

  const handleCopyButtonClick = () => {
    if (!selectedItem) {
      window.alert("Please select an item to copy.");
      return;
    }
    if (!selectLeverage) {
      window.alert("Please select desired leverage.");
      return;
    }
    if (!selectLock) {
      window.alert("Please select lock period.");
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      window.alert("Please enter a valid amount.");
      return;
    }

    setIsTraderCopied(true);
    const queryString = `?trader=${encodeURIComponent(
      JSON.stringify(traderData)
    )}&amount=${encodeURIComponent(amount)}&selectedItem=${encodeURIComponent(
      selectedItem
    )}&selectLeverage=${encodeURIComponent(
      selectLeverage
    )}&selectLock=${encodeURIComponent(selectLock)}`;
    router.push(`/copytrading/receiptTrade${queryString}`);
  };

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper
        sx={{
          padding: "10px 25x",
          position: "relative",
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "18px",
            fontWeight: "400",
            paddingBottom: "1rem",
            color: "#fff",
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
                <Image
                  src={traderData?.profileImage}
                  height={100}
                  width={100}
                  alt="profile"
                  loading="lazy"
                />
              </CardProfile>
              <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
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
                flexDirection: "column",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <ProSubTitle sx={{ justifyContent: "flex-end" }}>AUM</ProSubTitle>
              <Box
                sx={{
                  color: "#575B66",
                  fontWeight: 700,
                  fontSize: "12px",
                  fontFamily: "Montserrat",
                }}
              >
                77,634.00 USD
              </Box>
            </FlexRowItems>
          </Box>
        </ProTraderCard>

        <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
          <GraphRate
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <GraphValues>
              <GraphValue>Max. Drawdown</GraphValue>
              <FlexColumnItems>
                <select
                  id="select-items"
                  value={selectLeverage}
                  onChange={handleLeverageChange}
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    padding: "1px 0",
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
                    30 days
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
                fontSize: "12px",
                padding: "2px 3px",
                color: "#E73F3F",
              }}
            >
              -3.11%
            </Box>
          </GraphRate>
        </Box>

        <TraderSinglePermance>
          <Box className="Perfomance">
            {/* <h1>Perfomance</h1> */}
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
                  }}
                >
                  Select Items to Copy
                </label>
                <select
                  id="select-items"
                  value={selectedItem}
                  onChange={handleSelectChange}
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
                  }}
                >
                  <option value="USDT Perpetuals" id="options">
                    USDT Perpetuals
                  </option>
                  <option value="Spot" id="options">
                    Spot
                  </option>
                </select>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "20px",
                alignItems: "center",
              }}
            >
              <GraphRate>
                <GraphValues>
                  <GraphValue>ROI</GraphValue>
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
                  }}
                >
                  +1,200(46.5%)
                </Box>
              </GraphRate>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <CardValue>
                  <Box
                    sx={{ color: "#575B66", fontWeight: 400, fontSize: "12px" }}
                  >
                    Win Rate
                  </Box>{" "}
                </CardValue>
                <span
                  style={{
                    fontWeight: "700",
                    fontSize: "12px",
                    color: "#28A470",
                  }}
                >
                  87%
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                justifyContent: "center",
                mt: "10px",
                width: "100%",
                flexDirection: "column",
                gap: "1rem",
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
                    padding: "12px",
                    marginTop: "2px",
                    background: "#1E1E24",
                    color: "#585858",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    width: "100%",
                  }}
                >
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
                    padding: "12px",
                    marginTop: "2px",
                    color: "#585858",
                    lineHeight: "14px",
                    background: "#1E1E24",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="1 Days" id="options">
                    1 Days
                  </option>
                  <option value="7 Days" id="options">
                    7 Days
                  </option>
                  <option value="30 Days" id="options">
                    30 Days
                  </option>
                  <option value="90 Days" id="options">
                    90 Days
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
                  }}
                />
              </FlexColumnItems>
            </FlexRowItems>

            <BlueButton
              sx={{
                position: "fixed",
                bottom: "calc(57px + 10px)",
                width: "90%",
                left: "50%",
                transform: "translateX(-50%)",
                background: "#D6FC3E",
                color: "#000",
              }}
              onClick={handleCopyButtonClick}
              // disabled={!amount || parseFloat(amount) <= 0}
            >
              {isTraderCopied ? "Continue" : "Copy Now"}
            </BlueButton>
          </Box>
        </TraderSinglePermance>
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default TraderSingle;
