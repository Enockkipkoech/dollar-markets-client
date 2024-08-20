import React, { useContext, useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import { Box, CircularProgress } from "@mui/material";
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
    const value = parseFloat(amount);
    if (amount === "") {
      return "transparent";
    } else if (isNaN(value) || value < 35) {
      return "red";
    } else {
      return "yellow";
    }
  };

  const handleCopyButtonClick = async () => {
<<<<<<< HEAD
    const value = parseFloat(amount);
    
    if (isNaN(value) || value < 35) {
      toast.error("Please enter an amount greater than or equal to 35.");
      return;
    }
  
=======
    setLoading(true);
>>>>>>> 98c30308542d894f8189a56510566e6afdcdfcc8
    setIsClicked(true);
  
    // Check if all required fields are filled
    if (!selectedItem || !selectLeverage || !selectLock || !amount || value <= 0) {
      toast.error("Please fill all fields correctly.");
      setIsClicked(false);
      return;
    }
  
    try {
      // Perform the mutation to copy the trader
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
<<<<<<< HEAD
  
      // Show success message
      toast.success(response.data.authVerify.msg || "Successfully copied");
=======
      

>>>>>>> d18e5a033ff45b3a3d746631484850e5da7cb290
      setIsTraderCopied(true);
  
      // Build the query string for the receiptTrade page
      const queryString = `?trader=${encodeURIComponent(
        JSON.stringify(traderData)
      )}&amount=${encodeURIComponent(amount)}&selectedItem=${encodeURIComponent(
        selectedItem
      )}&selectLeverage=${encodeURIComponent(
        selectLeverage
      )}&selectLock=${encodeURIComponent(selectLock)}`;
<<<<<<< HEAD
  
      // Navigate to the receiptTrade page
=======
      setIsClicked(false);
      const notify = () =>
        toast.success(
          response.data.copyTheTrader?.message ||
            "Successfully copied, the trader"
        );
      notify();
>>>>>>> d18e5a033ff45b3a3d746631484850e5da7cb290
      router.push(`/copytrading/receiptTrade${queryString}`);
    } catch (error) {
<<<<<<< HEAD
      // Show error message
=======
      console.log("Error: ", error);
      console.log("Error -> : ", copyTheTraderError);
>>>>>>> d18e5a033ff45b3a3d746631484850e5da7cb290
      toast.error(
        copyTheTraderError?.message || "Insufficient balance. Please try again later"
      );
      setIsClicked(false);
    }

    setLoading(false);
  };
  

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper
        sx={{
          padding: "10px 25x",
          // position: "relative",
          width: "100%",
          height: "auto",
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
            sx={{
              minHeight: "32px",
              padding: "0 10px 8px 10px !important",
            }}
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
                  {/* Select want to trade with */}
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
                  {/* <option>Select what to trade</option> */}
                  <option value="crypto">Crypto</option>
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
                <GraphValues sx={{ padding: "0" }}>
                  <GraphValue sx={{ padding: "0" }}>Gain/Loss</GraphValue>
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
<<<<<<< HEAD
            <Box sx={{ marginTop: "7rem" }}>
              {isClicked ? (
=======
            <Box sx={{}}>
              {loading ? (
>>>>>>> 98c30308542d894f8189a56510566e6afdcdfcc8
                <BlueButton
                  sx={{
                    // position: "fixed",
                    bottom: "calc(57px + 10px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#D6FC3E",
                    color: "#000",
                    fontFamily: "DM Sans",
                    marginBottom: "3rem",
                    maxWidth: "350px",
                  }}
                  onClick={handleCopyButtonClick}
                  disabled={loading}
                  // disabled={!amount || parseFloat(amount) <= 0}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "5px",
                    }}
                  >
                    <CircularProgress sx={{ color: "#fff" }} />
                    <b>Copying the trader .... </b>
                  </span>
                </BlueButton>
              ) : (
                <BlueButton
                  sx={{
                    // position: "fixed",
                    bottom: "calc(57px + 10px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#D6FC3E",
                    color: "#000",
                    fontFamily: "DM Sans",
                    marginBottom: "3rem",
                    maxWidth: "350px",
                  }}
                  onClick={handleCopyButtonClick}
                  // disabled={!amount || parseFloat(amount) <= 0}
                >
                  {isTraderCopied ? "Copied Trade" : "Copy Now"}
                </BlueButton>
              )}
            </Box>
          </Box>
        </TraderSinglePermance>
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default withAuth(TraderSingle);
