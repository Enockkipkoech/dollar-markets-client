import React, { use, useState } from "react";
import DefaultLayout from "../layouts";
import { Box, Grid } from "@mui/material";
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
import { PAYMENT_METHODS_QUERY } from "@/queries/paymentMethods";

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
  const { data: paymentData } = useQuery(PAYMENT_METHODS_QUERY);
  console.log(paymentData?.paymentMethods);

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
              {/* button */}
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
              >
                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Box>
                    <Image src="/mpesa.png" width={53} height={21} alt="" />
                  </Box>
                  <BlackTypo>Top up with {method.name}</BlackTypo>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {" "}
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

        <Grid container spacing={1} sx={{ marginTop: "10px" }}>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#0063F5",
                borderRadius: "5px 0 0 5px",
                color: "#fff",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
              }}
            >
              KES. 28,000
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                backgroundColor: "#0063F5",
                color: "#fff",
                height: "56px",
                alignItems: "start",
                display: "flex",
                flexDirection: "column",
                fontSize: "12px",
                justifyContent: "center",
                gap: "5px",
                paddingLeft: "10px",
                fontFamily: "Roboto",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "35px",
                }}
              >
                <Box
                  sx={{
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  Instant
                </Box>
                <Box
                  sx={{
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
                  }}
                >
                  {/* buttons */}
                  <Box>iP2P</Box>
                  <AccessTimeIcon fontSize="small" sx={{ color: "#116DF5" }} />
                </Box>
              </Box>

              <Box
                sx={{
                  fontWeight: "400",
                  fontSize: "12px",
                }}
              >
                Ksh 140.00= $1.00
              </Box>
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#0063F5",
                borderRadius: "0 5px 5px 0",
                color: "#fff",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
              }}
            >
              $ 200.00
            </Box>
          </Grid>
        </Grid>
        {data.map((item, index) => (
          <Grid container spacing={1} sx={{ marginTop: "10px" }} key={index}>
            <Grid item xs={3}>
              <Box
                sx={{
                  backgroundColor: "#EDF1F7",
                  borderRadius: index === 0 ? "5px 0 0 5px" : "0",
                  color: "#6C757D",
                  height: "56px",
                  alignItems: "center",
                  display: "flex",
                  fontSize: "12px",
                  justifyContent: "center",
                  fontWeight: "400",
                  fontFamily: "Roboto",
                  border: "1px solid #116DF5",
                }}
              >
                {item.amount}
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box
                sx={{
                  backgroundColor: "#EDF1F7",
                  color: "#6C757D",
                  height: "56px",
                  alignItems: "start",
                  display: "flex",
                  flexDirection: "column",
                  fontSize: "12px",
                  justifyContent: "center",
                  gap: "5px",
                  paddingLeft: "10px",
                  fontFamily: "Roboto",
                  border: "1px solid #116DF5",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "35px",
                  }}
                >
                  <Box
                    sx={{
                      fontSize: "15px",
                      fontWeight: "700",
                      color: "#116DF5",
                    }}
                  >
                    {item.duration}
                  </Box>
                  <Box
                    sx={{
                      color: "#6C757D",
                      fontSize: "12px",
                      justifyContent: "center",
                      fontWeight: "400",
                      fontFamily: "Roboto",
                    }}
                  >
                    {item.exchange}
                  </Box>
                </Box>

                <Box
                  sx={{
                    fontWeight: "400",
                    fontSize: "12px",
                  }}
                >
                  {item.rate}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={3}>
              <Box
                sx={{
                  backgroundColor: "#EDF1F7",
                  borderRadius: index === 0 ? "0 5px 5px 0" : "0",
                  color: "#6C757D",
                  height: "56px",
                  alignItems: "center",
                  display: "flex",
                  fontSize: "12px",
                  justifyContent: "center",
                  fontWeight: "400",
                  fontFamily: "Roboto",
                  border: "1px solid #116DF5",
                }}
              >
                $ 200.00
              </Box>
            </Grid>
          </Grid>
        ))}
      </Box>
    </DefaultLayout>
  );
};

export default Explore;
