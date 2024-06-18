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
import { Box, Divider, TextField } from "@mui/material";
import { BlueButton, RedButton } from "@/styles/Buttons";
import { useRouter, useSearchParams } from "next/navigation";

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
        }}
      >
        <ProTraderCard>
          <Box
            className="trader"
            sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
          >
            <FlexRowItems>
              <img src={traderData?.profileImage} alt="profile" />
              <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                <FlexRowItems>
                  <Box
                    className="name"
                    sx={{
                      fontWeight: "500",
                      fontSize: "15px",
                      fontFamily: "Montserrat",
                      color: "#393939",
                    }}
                  >
                    {traderData?.name}
                  </Box>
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
                <Box
                  className="followers"
                  sx={{
                    fontWeight: "700",
                    fontSize: "12px",
                    fontFamily: "Montserrat",
                    color: "#0063F5",
                  }}
                >
                  AMT: {traderData?.aum}
                </Box>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{ alignItems: "center", gap: "10px", marginTop: "18px" }}
            >
              <Box
                className="followers"
                sx={{
                  color: "#6C6C6C",
                  fontWeight: 400,
                  fontSize: "9px",
                  fontFamily: "Inter",
                }}
              >
                Profit Sharing
              </Box>
              <div
                className="gray-tag-box"
                style={{ fontSize: "9px", color: "#585858" }}
              >
                <span className="green_text">15%</span>
              </div>
            </FlexRowItems>
          </Box>
          <FlexRowItems
            sx={{
              padding: "0 10px",
              justifyContent: "space-between",
              mt: "15px",
            }}
          >
            <FlexColumnItems sx={{ gap: "5px" }}>
              <span
                style={{
                  fontSize: "9px",
                  color: "#6C6C6C",
                  fontFamily: "Montserrat",
                }}
              >
                Followers
              </span>
              <span className="blue_text">{traderData?.followers}</span>
            </FlexColumnItems>

            <FlexColumnItems sx={{ gap: "5px" }}>
              <span
                style={{
                  fontSize: "9px",
                  color: "#6C6C6C",
                  fontFamily: "Montserrat",
                }}
              >
                Trading Days
              </span>
              <span className="blue_text" style={{ textAlign: "center" }}>
                36
              </span>
            </FlexColumnItems>

            <FlexColumnItems sx={{ gap: "5px" }}>
              <Drawdown>
                <DrawdropTitle>
                  Max Drawdown{" "}
                  <span
                    style={{
                      textAlign: "center",
                      backgroundColor: "#F0F0F0",
                      borderRadius: "4px",
                      padding: "2px 4px 2px 4px",
                      marginLeft: "3px",
                      color: "#FC5656",
                    }}
                  >
                    30 days
                  </span>
                </DrawdropTitle>
                <Box
                  sx={{
                    display: "flex",
                    textAlign: "flex-end",
                    justifyContent: "flex-end",
                    borderRadius: "4px",
                    color: "#FC5656",
                    fontSize: "9px",
                  }}
                >
                  {traderData.maxDrawdown30days}
                </Box>
              </Drawdown>
            </FlexColumnItems>
          </FlexRowItems>
        </ProTraderCard>

        <TraderSinglePermance>
          <Box className="Perfomance">
            <h1>Perfomance</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <FlexRowItems sx={{ justifyContent: "space-between" }}>
              <FlexColumnItems>
                <label
                  htmlFor="select-items"
                  style={{
                    background: "#F0F0F0",
                    fontSize: "10px",
                    padding: "3px",
                    color: "#585858",
                    width: "110px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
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
                    background: "none",
                    padding: "2px 0",
                    marginTop: "2px",
                    color: "#16930C",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="" disabled id="options">
                    Select an option
                  </option>
                  <option value="USDT Perpetuals" id="options">
                    USDT Perpetuals
                  </option>
                  <option value="Spot" id="options">
                    Spot
                  </option>
                </select>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                  }}
                >
                  +97.7%
                </span>
                <span style={{ display: "flex", gap: "3px" }}>
                  <span
                    className="gray-tag-box"
                    style={{ fontSize: "10px", color: "#585858" }}
                  >
                    ROI Last 7 Days
                  </span>
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#252525",
                  }}
                >
                  {winRatePercentage}
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "10px", color: "#585858" }}
                >
                  Win rate
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#DD4B4B",
                  }}
                >
                  -3.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "10px", color: "#585858" }}
                >
                  Max drawdown
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  className="green_text"
                  style={{ fontWeight: "500", fontSize: "12px" }}
                >
                  +12.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "10px", color: "#585858" }}
                >
                  Avg PNL per trade
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems>
                <select
                  id="select-items"
                  value={selectLeverage}
                  onChange={handleLeverageChange}
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    padding: "3px 0",
                    marginTop: "2px",
                    color: "#585858",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="" disabled id="options">
                    Select Desired Leverage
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

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <select
                  id="select-items"
                  value={selectLock}
                  onChange={handleLockChange}
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    padding: "3px 0",
                    marginTop: "2px",
                    color: "#585858",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="" disabled id="options">
                    Select Lock Period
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
            </FlexRowItems>
          </Box>
        </TraderSinglePermance>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "10px",
            margin: "3rem 0 0 0",
          }}
        >
          <h2
            style={{
              fontFamily: "Montserrat",
              fontWeight: 400,
              fontSize: "15px",
              color: "#6C6C6C",
            }}
          >
            Max. 300,000 USDT
          </h2>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              width: "100%",
            }}
          >
            <TextField
              id="amount-input"
              label={`0.0 ${currency === "USDT" ? "USD" : "KSH"}`}
              variant="outlined"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              fullWidth
              placeholder="Enter amount"
              InputProps={{
                sx: {
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                },
              }}
            />
          </Box>
        </Box>

        <BlueButton
          sx={{
            position: "fixed",
            bottom: "calc(57px + 10px)",
            width: "90%",
            left: "50%",
            transform: "translateX(-50%)",

            ":hover": {
              background: "#1D6FF2",
            },
          }}
          onClick={handleCopyButtonClick}
          disabled={!amount || parseFloat(amount) <= 0}
        >
          {isTraderCopied ? "Continue" : "Copy"}
        </BlueButton>
        {/* {!isTraderCopied ? (
        ) : (
          <RedButton
            sx={{
              position: "fixed",
              bottom: "calc(57px + 10px)",
              width: "90%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
            onClick={() => toggleOptOutModal()}
          >
            Opt Out
          </RedButton>
        )} */}
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default TraderSingle;
