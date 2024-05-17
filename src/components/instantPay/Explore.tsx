import React, { use, useEffect, useState } from "react";
import DefaultLayout from "../layouts";
import { Box, Grid, styled } from "@mui/material";
import Deposit from "../../../public/explorer/deposit.svg";
import Withdraw from "../../../public/explorer/widthraw.svg";
import Transfer from "../../../public/explorer/transfer.svg";
import Image, { StaticImageData } from "next/image";
import History from "../../../public/explorer/history.svg";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { BlackTypo, GreyTypo } from "@/styles/Typos";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useQuery } from "@apollo/client";
import { ADVERTSIMENTS__QUERY, PAYMENT_METHODS_QUERY } from "@/queries/ip2p";
import { FlexRowItems } from "@/styles/account-styles";

interface AdsContainerProps {
  isDuration5Less: boolean;
}
const AdsContainer = styled(Box)<AdsContainerProps>((props) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  width: "100%",
  height: "59px",
  ".common-font": {
    fontFamily: "Roboto",
    fontSize: "10px",
    fontWeight: "400",
  },
  ".left-box": {
    borderTopLeftRadius: "5px",
    borderBottomLeftRadius: "5px",
    width: "22%",
    height: "100%",
    background: props.isDuration5Less ? "#116DF5" : "#EDF1F7",
    border: "1px solid #116DF5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: props.isDuration5Less ? "#fff" : "#6C757D",
  },
  ".center-box": {
    width: "54%",
    height: "100%",
    background: props.isDuration5Less ? "#116DF5" : "#EDF1F7",
    border: "1px solid #116DF5",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "10px",
    ".duration": {
      fontFamily: "Roboto",
      fontSize: "12px",
      fontWeight: "500",
      color: props.isDuration5Less ? "#fff" : "#116DF5",
    },
    ".advertiser": {
      fontFamily: "Inter",
      fontSize: "10px",
      fontWeight: "300",
      color: props.isDuration5Less ? "#fff" : "#415156",
    },
    ".range": {
      fontFamily: "Roboto",
      fontSize: "12px",
      fontWeight: "400",
      color: props.isDuration5Less ? "#fff" : "#415156",
    },
  },
  ".right-box": {
    borderTopRightRadius: "5px",
    borderBottomRightRadius: "5px",
    width: "22%",
    height: "100%",
    background: props.isDuration5Less ? "#116DF5" : "#EDF1F7",
    border: "1px solid #116DF5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: props.isDuration5Less ? "#fff" : "#6C757D",
  },

  ".instantPay": {
    backgroundColor: "#F4F3F8",
    color: "#116DF5",
    height: "20px",
    alignItems: "center",
    display: "flex",
    fontSize: "12px",
    padding: "6px",
    justifyContent: "center",
    fontWeight: "400",
    fontFamily: "Roboto",
    borderRadius: "5px",
    gap: "5px",
  },
}));

interface ExploreProps {
  title: string;
  icon: StaticImageData;
}

const Explore = () => {
  const [hideAmounts, setHideAmounts] = useState(false);

  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };
  const Menu: ExploreProps[] = [
    {
      title: "deposit",
      icon: Deposit,
    },
    {
      title: "withdraw",
      icon: Withdraw,
    },
    {
      title: "transfer",
      icon: Transfer,
    },
    {
      title: "history",
      icon: History,
    },
  ];

  const data = [
    {
      amount: "KES. 28,000",
      duration: "1-2 Hrs",
      exchange: "Binance P2P",
      rate: "Ksh 140.00= $1.00",
    },
    {
      amount: "KES. 28,000",
      duration: "1 Day",
      exchange: "Card",
      rate: "Ksh 140.00= $1.00",
    },
    {
      amount: "KES. 28,000",
      duration: "1 Day",
      exchange: "Card",
      rate: "Ksh 140.00= $1.00",
    },
  ];
  const transactions = [
    {
      title: "Total Balance",
      amountKsh: "Ksh 87, 092.65",
      amount$: "$ 52,325",
      change: "KES 624(+0.23%) Today",
    },
  ];

  //use PAYMENT_METHODS_QUERY to fetch payment methods
  const { data: paymentData, refetch: refetchPaymentMethods } = useQuery(
    PAYMENT_METHODS_QUERY
  );

  const { data: Ads, refetch: refetchAds } = useQuery(ADVERTSIMENTS__QUERY);
  console.log(Ads);

  const toNativeCurrency = (amount: number, price: number) => {
    //amount is the amount in dollars
    //price is current market price in eg.Ksh
    return "Ksh." + (amount * price).toFixed(2);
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
      refetchPaymentMethods();
      refetchAds();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchPaymentMethods]);

  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "2%" }}>
        <CardContainer>
          <ItemsRow>
            {transactions.map((transaction, index) => (
              <ItemsColumn key={index}>
                <ItemsRow sx={{ gap: "10px" }}>
                  <span className="title">{transaction.title}</span>
                  {hideAmounts ? (
                    <RemoveRedEyeOutlinedIcon
                      fontSize="small"
                      sx={{ color: "#828282", cursor: "pointer" }}
                      onClick={handleToggleAmountVisibility}
                    />
                  ) : (
                    <VisibilityOffIcon
                      fontSize="small"
                      sx={{ color: "#828282", cursor: "pointer" }}
                      onClick={handleToggleAmountVisibility}
                    />
                  )}
                </ItemsRow>
                <span className="balance">
                  {hideAmounts ? "*******" : transaction.amountKsh}
                </span>
                <span className="currency">
                  {hideAmounts ? "*****" : transaction.amount$}
                </span>
                <br />
                <span className="title">
                  {hideAmounts ? "******" : transaction.change}
                </span>
              </ItemsColumn>
            ))}
            {/* graph */}
            <Image src="/explorer/graph.svg" width={74} height={41} alt="" />
          </ItemsRow>
        </CardContainer>
        <Grid container sx={{ marginTop: "20px" }}>
          {Menu.map((item, index) => (
            <Grid item xs={3} key={index}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#FFFFFF",
                  height: "72px",
                  borderRadius: "5px",
                  boxShadow: "#ffff",
                  width: "95%",
                  margin: "auto",
                  gap: "5px",
                  cursor: "pointer",
                }}
              >
                <Image src={item.icon} width={32} height={32} alt="" />
                <Box
                  sx={{
                    color: "#6C757D",
                    fontFamily: "Roboto",
                    fontWeight: "400",
                    fontSize: "12px",
                  }}
                >
                  {item.title}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            display: "flex",
            gap: "5px",
            mt: "7%",
            flexDirection: "column",
          }}
        >
          {paymentData?.paymentMethods.map((method: any, index: number) => (
            <>
              <Box
                sx={{
                  p: "18px 10px  18px  10px",
                  background: "#fff",
                  display: "flex",
                  borderRadius: "12px",
                  boxShadow: "rgba(0, 0, 0, 0.075)",
                  justifyContent: "space-between",
                }}
                key={index}
              >
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Box>
                    <Image
                      src=""
                      width={53}
                      height={21}
                      alt="payment-mtd-icon"
                    />
                  </Box>
                  <BlackTypo>Top up with {method.name}</BlackTypo>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <GreyTypo>Recommended</GreyTypo>
                  <KeyboardArrowRightIcon
                    sx={{
                      color: "#6C757D",
                      height: "14.07px",
                      width: "14.9px",
                    }}
                  />
                </Box>
              </Box>
            </>
          ))}
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            mt: "7%",
          }}
        >
          {Ads?.ads.map((item: any, index: number) => (
            <AdsContainer key={index} isDuration5Less={item.duration <= 5}>
              <Box className="left-box common-font">Ksh.{item.price}</Box>
              <Box className="center-box">
                <FlexRowItems
                  sx={{ justifyContent: "space-between", width: "100%" }}
                >
                  <span className="duration">
                    {item.duration <= 5
                      ? "instant"
                      : formatTimeToMinsHourDays(item.duration)}
                  </span>
                  {item.duration <= 5 ? (
                    <>
                      <Box className="instantPay">
                        <Box>iP2P</Box>
                        <AccessTimeIcon
                          fontSize="small"
                          sx={{ color: "#116DF5" }}
                        />
                      </Box>
                    </>
                  ) : (
                    <span className="advertiser">
                      {item.advertiser.username}
                    </span>
                  )}
                </FlexRowItems>
                <span className="range">
                  {toNativeCurrency(item.limit, item.price)}-
                  {toNativeCurrency(item.limit, item.available)}
                </span>
              </Box>
              <Box className="right-box common-font">
                ${item.available.toFixed(2)}
              </Box>
            </AdsContainer>
          ))}
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Explore;
