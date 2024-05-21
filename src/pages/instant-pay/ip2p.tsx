import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  AdCard,
  AdContainer,
  BuySellBtn,
  BuySellTab,
  BuySellTabsWrapper,
  Ip2pContainer,
  ItemsSelectBox,
} from "@/styles/instant-styles";
import { Box } from "@mui/material";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import VerifiedIcon from "@mui/icons-material/Verified";
import { ADVERTSIMENTS__QUERY, PAYMENT_METHODS_QUERY } from "@/queries/ip2p";
import { useQuery } from "@apollo/client";
import HandleSelectItems from "@/components/handleSelectItems";

const Ip2p = () => {
  const [tab, setTab] = useState("Buy");
  const [token, setTokens] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [filterByName, setFilterByName] = useState("");

  const isBuy = tab === "Buy";

  const { data: paymentData, refetch: refetchPaymentMethods } = useQuery(
    PAYMENT_METHODS_QUERY
  );
  console.log("paymentData", paymentData);
  const { data: Ads, refetch: refetchAds } = useQuery(ADVERTSIMENTS__QUERY);
  console.log("Ads", Ads);

  //filter add by side(Buy, Sell) or payment method or token
  const filterAds = () => {
    if (!Ads) return [];

    return Ads.ads.filter((ad: any) => {
      if (tab === "Buy" && ad.side === "Buy") return true;
      if (tab === "Sell" && ad.side === "Sell") return true;
      if (ad.paymentMethods.name === paymentMethod) return true;
      if (ad.fiat.symbol === token) return true;
      return false;
    });
  };

  console.log("filteredAds", filterAds());

  const toNativeCurrency = (
    amount: number,
    price: number,
    fiatSymbol: string
  ) => {
    //amount is the amount in dollars
    //price is current market price in eg.Ksh
    return `${fiatSymbol} ` + (amount * price).toFixed(2);
  };

  // Format duration time to minutes, hours, and days
  const formatTimeToMinsHourDays = (time: number) => {
    if (time < 60) {
      return `${time} mins`;
    } else if (time < 120) {
      return `${Math.floor(time / 60)} hr`;
    } else if (time < 1440) {
      return `${Math.floor(time / 60)} hrs`;
    } else if (time < 2880) {
      return `${Math.floor(time / 1440)} day`;
    } else {
      return `${Math.floor(time / 1440)} days`;
    }
  };

  //refetch after every 1 minute
  useEffect(() => {
    const interval = setInterval(() => {
      refetchAds();
      refetchPaymentMethods();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchAds, refetchPaymentMethods]);

  return (
    <DefaultLayout>
      <Ip2pContainer>
        <h1>P2P</h1>
        <BuySellTabsWrapper>
          {["Buy", "Sell"].map((item) => (
            <BuySellTab
              key={item}
              onClick={() => setTab(item)}
              className={tab === item ? "active" : ""}
            >
              {item}
            </BuySellTab>
          ))}
        </BuySellTabsWrapper>
        <ItemsSelectBox>
          <HandleSelectItems
            selectItem={token}
            setSelectItem={setTokens}
            selectDataItems={["USDT", "KES"]}
            placeholder=""
          />

          <HandleSelectItems
            selectItem={paymentMethod}
            setSelectItem={setPaymentMethod}
            //map through the payment methods
            selectDataItems={paymentData?.paymentMethods?.map(
              (method: { name: string }) => {
                return method.name;
              }
            )}
            placeholder="Payment"
          />
        </ItemsSelectBox>
        <AdContainer>
          {Ads?.ads?.map((ad: any, index: number) => (
            <AdCard key={index}>
              <FlexRowItems sx={{ alignItems: "center" }}>
                <Box className="ad-user-icon">
                  <img src={ad.advertiser.photo} alt="" />
                </Box>
                <header>{ad.advertiser.username}</header>
                {ad.advertiser.emailVerified && (
                  <VerifiedIcon
                    sx={{
                      display: "flex",
                      fontSize: "8px",
                      color: "#175CE1",
                      ml: "2px",
                    }}
                  />
                )}
              </FlexRowItems>
              <FlexRowItems
                sx={{
                  alignItems: "center",
                  marginTop: "5px",
                  justifyContent: "space-between",
                }}
              >
                <Box className="desc">
                  <p>122 Trades</p>|<p>Completion 99%</p>|
                  <p>
                    <AccessTimeFilledIcon sx={{ fontSize: "8px" }} />
                    {formatTimeToMinsHourDays(ad.duration)}
                  </p>
                </Box>
                <Box className="instant-pay-tag">instant</Box>
              </FlexRowItems>

              <FlexRowItems
                sx={{ justifyContent: "space-between", mt: "10px" }}
              >
                <FlexColumnItems sx={{ gap: "2px" }}>
                  <Box className="amount">
                    {ad.fiat.symbol} {ad.price}
                  </Box>
                  <Box className="grayFade">
                    Available:{" "}
                    <span>
                      {toNativeCurrency(ad.available, ad.price, ad.fiat.symbol)}
                    </span>
                  </Box>
                  <Box className="grayFade">
                    Limit:{" "}
                    <span>
                      {toNativeCurrency(ad.limit, ad.price, ad.fiat.symbol)}-
                      {toNativeCurrency(ad.available, ad.price, ad.fiat.symbol)}
                    </span>
                  </Box>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "2px", alignItems: "flex-end" }}>
                  <BuySellBtn
                    sx={{
                      background: isBuy ? "" : "#EF454A",
                      "&:hover": {
                        background: isBuy ? "#2EBD85" : "#EF454A",
                      },
                    }}
                  >
                    {isBuy ? "Buy" : "Sell"}
                  </BuySellBtn>
                  <Box className="grayFade">MPESA</Box>
                </FlexColumnItems>
              </FlexRowItems>
            </AdCard>
          ))}
        </AdContainer>
      </Ip2pContainer>
    </DefaultLayout>
  );
};

export default Ip2p;
