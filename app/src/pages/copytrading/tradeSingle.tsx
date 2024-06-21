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
import { Badge, Box } from "@mui/material";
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

const TraderSingle = () => {
  const [amount, setAmount] = useState("");

  const [isTraderCopied, setIsTraderCopied] = useState(false);

  const [selectedItem, setSelectedItem] = useState("1 vs 1");
  const [selectLeverage, setLeverage] = useState("1x");
  const [selectLock, setLock] = useState("2 Days");

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  const shapeStyles = { bgcolor: "primary.main", width: 40, height: 40 };
  const shapeCircleStyles = { borderRadius: "50%" };
  const rectangle = <Box component="span" sx={shapeStyles} />;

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
              {/* Suggested by Paul - don't delete */}
              {/* <FlexColumnItems>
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
                  <option value="30 days" disabled id="options">
                    30 days
                  </option>
                  <option value="60 days" id="options">
                    60 days
                  </option>
                  <option value="90 days" id="options">
                    90 days
                  </option>
                </select>
              </FlexColumnItems> */}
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
                    appearance: "none", // This removes the default dropdown arrow
                    paddingRight: "30px", // Adjust padding to create space for custom arrow
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`, // Custom arrow icon
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 8px top 50%", // Adjust position of the arrow
                    backgroundColor: "#1E1E24", // Match background color to select background
                  }}
                >
                  <option value="1" id="options">
                    1 vs 1
                  </option>
                  <option value="3" id="options">
                    3 times
                  </option>
                  <option value="5" id="options">
                    5 times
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
                      <option value="90 days" disabled id="options">
                        90 days
                      </option>
                      <option value="1x" id="options">
                        60 days
                      </option>
                      <option value="3x" id="options">
                        30 days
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
                    background: "#1E1E24",
                    padding: "12px",
                    marginTop: "2px",
                    color: "#575B66",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    appearance: "none", // This removes the default dropdown arrow
                    paddingRight: "30px", // Adjust padding to create space for custom arrow
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`, // Custom arrow icon
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 8px top 50%", // Adjust position of the arrow
                    backgroundColor: "#1E1E24", // Match background color to select background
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
                    background: "#1E1E24",
                    padding: "12px",
                    marginTop: "2px",
                    color: "#575B66",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    appearance: "none", // This removes the default dropdown arrow
                    paddingRight: "30px", // Adjust padding to create space for custom arrow
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`, // Custom arrow icon
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 8px top 50%", // Adjust position of the arrow
                    backgroundColor: "#1E1E24", // Match background color to select background
                  }}
                >
                  <option
                    value="1 Day"
                    className="coming-soon"
                    style={{ position: "relative" }}
                    disabled
                  >
                    1 Day &nbsp;
                    <span className="coming-soon">Coming Soon</span>
                  </option>

                  <option value="2 Days" id="options">
                    2 Days
                  </option>
                  <option value="5 Days" id="options">
                    5 Days
                  </option>
                  <option value="10 Days" id="options">
                    10 Days
                  </option>
                  <option
                    value="1 Month"
                    className="coming-soon"
                    style={{ position: "relative" }}
                    disabled
                  >
                    1 Month &nbsp;
                    <span className="coming-soon">Coming Soon</span>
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
                fontFamily: "Montserrat",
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
