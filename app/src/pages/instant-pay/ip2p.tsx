import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  AdCard,
  AdContainer,
  BuySellBtn,
  BuySellTab,
  BuySellTabsWrapper,
  CardWrapper,
  GetListedBtn,
  Ip2pContainer,
  ItemsSelectBox,
  SwapCard,
  SwapContainer,
} from "@/styles/instant-styles";
import { Box } from "@mui/material";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import VerifiedIcon from "@mui/icons-material/Verified";
import {
  ADVERTSIMENTS__QUERY,
  GET_COINS,
  PAYMENT_METHODS_QUERY,
} from "@/queries/ip2p";
import { useQuery } from "@apollo/client";
import HandleSelectItems from "@/components/handleSelectItems";
import { useRouter } from "next/router";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import AddIcon from "@mui/icons-material/Add";
import { TextContainer } from "@/styles/subscriptionStyles";

const Ip2p = () => {
  const router = useRouter();

  const [tab, setTab] = useState("Buy");
  const [token, setTokens] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const isBuy = tab === "Buy";

  // --------Fetch data from the server--------
  const { data: paymentData, refetch: refetchPaymentMethods } = useQuery(
    PAYMENT_METHODS_QUERY
  );
  const {
    data: Ads,
    refetch: refetchAds,
    loading: isLoading,
  } = useQuery(ADVERTSIMENTS__QUERY);
  const { data: Coins, refetch: refetchCoins } = useQuery(GET_COINS);

  //filter Ad by side(Buy, Sell) or payment method or token
  const filteredAds = useMemo(() => {
    return Ads?.ads?.filter(
      (ad: {
        coin: any;
        side: string;
        isApproved: boolean;
        paymentMethods: { name: string }[];
      }) => {
        // Check if the ad side matches the selected tab (Buy or Sell)
        const sideMatch = ad.side === tab;
        const isApproved = ad.isApproved === true;

        // Check if the ad's payment methods include the selected payment method
        const paymentMethodMatch = ad.paymentMethods.some(
          (method: { name: string }) => method.name === paymentMethod
        );

        // Check if the ad's coin symbol matches the selected token
        const tokenMatch = ad.coin.symbol === token;

        // Return true if both conditions are met
        return (
          sideMatch &&
          isApproved && //show only approved ads
          (token === "" || token === "All coins" || tokenMatch) &&
          (paymentMethod === "" ||
            paymentMethod === "All payment methods" ||
            paymentMethodMatch)
        );
      }
    );
  }, [Ads, tab, paymentMethod, token]);

  const toNativeCurrency = (
    amount: number,
    price: number,
    fiatSymbol: string
  ) => {
    //amount is the amount in dollars
    //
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
      refetchCoins();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchAds, refetchPaymentMethods, refetchCoins]);

  //refetch after every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchAds();
    }, 1000 * 5);
    return () => clearInterval(interval);
  }, [refetchAds]);

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
        <SwapContainer>
          {/* <TextContainer> */}
            <h1>Buy & Sell <br /><h2>Cryptocurrency</h2></h1>
          {/* </TextContainer> */}
          <SwapCard>
            <CardWrapper>
            <h1>What is ip2p</h1>
            <p>IP2P (Instant Peer-to-Peer) lets you trade cryptocurrencies directly with others in real-time. Transactions are executed instantly, without waiting for the counterparty. You can pay with Mpesa, Credit Cards, bank transfers or e-wallets This platform offers fast, safe transactions using a peer-to-peer model.</p>
            </CardWrapper>
          </SwapCard>
        </SwapContainer>
        <Ip2pContainer>
          {/* <h1>IP2P</h1> */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "auto",
              // background: "red",
              marginTop: "15px",
            }}
          >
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
            <GetListedBtn onClick={() => router.push("/instant-pay/post-ad")}>
              Post AD
            </GetListedBtn>
          </Box>
          <ItemsSelectBox>
            <HandleSelectItems
              selectItem={token}
              setSelectItem={setTokens}
              selectDataItems={[
                "All coins",
                ...(Coins?.coins?.map(
                  (token: { symbol: string }) => token.symbol
                ) || []),
              ]}
              placeholder="Coins"
            />

            <HandleSelectItems
              selectItem={paymentMethod}
              setSelectItem={setPaymentMethod}
              //map through the payment methods
              selectDataItems={[
                "All payment methods",
                ...(paymentData?.paymentMethods?.map(
                  (method: { name: string }) => method.name
                ) || []),
              ]}
              placeholder="Payment"
            />
          </ItemsSelectBox>
          <AdContainer>
            {isLoading && (
              <SkeletonLoader numberOfSkeletons={20} variant={"table"} />
            )}
            {!isLoading && filteredAds?.length === 0 && (
              <h2>No ads available</h2>
            )}
            {!isLoading &&
              filteredAds &&
              filteredAds?.map((ad: any, index: number) => (
                <AdCard key={index}>
                  <FlexRowItems sx={{ alignItems: "center" }}>
                    <Box className="ad-user-icon">
                      <img src={ad.advertiser.photo} alt="" />
                    </Box>
                    <header>
                      {ad.advertiser.firstName} {ad.advertiser.lastName}
                    </header>
                    {ad.advertiser.phoneVerified && (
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
                      {/* <p>122 Trades</p>|<p>Completion 99%</p>| */}
                      <p>
                        <AccessTimeFilledIcon sx={{ fontSize: "8px" }} />
                        {formatTimeToMinsHourDays(ad.duration)}
                      </p>
                    </Box>
                    {ad.duration <= 5 && (
                      <Box className="instant-pay-tag">Instant Pay</Box>
                    )}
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
                          {toNativeCurrency(
                            ad.available,
                            ad.price,
                            ad.fiat.symbol
                          )}
                        </span>
                      </Box>
                      <Box className="grayFade">
                        Limit:{" "}
                        <span>
                          {toNativeCurrency(ad.limit, ad.price, ad.fiat.symbol)}
                          -
                          {toNativeCurrency(
                            ad.available,
                            ad.price,
                            ad.fiat.symbol
                          )}
                        </span>
                      </Box>
                    </FlexColumnItems>

                    <FlexColumnItems
                      sx={{ gap: "2px", alignItems: "flex-end" }}
                    >
                      <BuySellBtn
                        sx={{
                          background: isBuy ? "" : "#EF454A",
                          "&:hover": {
                            background: isBuy ? "#2EBD85" : "#EF454A",
                          },
                        }}
                        onClick={() =>
                          router.push(`/instant-pay/topup?adId=${ad.id}`)
                        }
                      >
                        {isBuy ? "Buy" : "Sell"}
                      </BuySellBtn>
                      {ad.paymentMethods.map((method: any, index: number) => (
                        <Box className="grayFade" key={index}>
                          {method.name}
                        </Box>
                      ))}
                    </FlexColumnItems>
                  </FlexRowItems>
                </AdCard>
              ))}
          </AdContainer>
        </Ip2pContainer>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Ip2p;
