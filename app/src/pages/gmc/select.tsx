import React from "react";
import DefaultLayout from "@/components/layouts";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import {  LandingCardContainer } from "@/styles/landing-styles";
import router from "next/router";
import Cookies from "js-cookie";
import AuthCard from "@/components/AuthCard";

function Select() {
  const article_data = [
    {
      title: "ip2p",
      description:
        "Instant p2p, users can easily onramp and offramp digital assets by engagin in dollarapp's ip2p. Choose from multiple vendors for the best rates and deals.",
      image: "https://assets.staticimg.com/cms/media/8ElqEtecyYH5xDXmVClD5pTnD8pzDUTcWDEvVOPuA.png",
      lnk: "/instant-pay/ip2p",
    },
    {
      title: "Copy Trading",
      description:
        "Earn like the pros with Dollar App's Copy Trading. Mirror the trades of top investors and watch your portfolio grow. It's easy, automated, and profitable. Start today and trade smarter!",
      image: "https://d2tpnh780x5es.cloudfront.net/rebrand-prod/psmgof5u/lp1_header_phone_2_trans.png",
      lnk: "/copytrading/proTraders",
    },
    {
      title: "Save and Earn",
      description:
        "Secure your funds and watch them grow with competitive interest rates. Whether for a rainy day or a specific goal, every dollar saved earns you more. Start today and let your savings work for you!",
      image: "https://static.news.bitcoin.com/wp-content/uploads/2021/02/IbS0x3CH-crypto-earning-vs--savings-accounts-how-you-can-get-up-to-17-annually-holding-digital-assets.jpg",
      lnk: "/wallet",
    },
  ];

  return (
    <>
      <DefaultLayout>
          <AuthCard title="Grow your money"/>
          <Box
            sx={{
              boxShadow: 3,
              paddingTop: 2,
              borderRadius: "10px",
              mb: "1rem",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box sx={{ width: "20%" }}>
                <Image
                  src="/dollarmarketsmini.svg"
                  width={74}
                  height={20}
                  alt=""
                />
              </Box>
              <Box sx={{ width: "80%" }}>
                <Typography
                  sx={{
                    color: "#0063F5",
                    fontWeight: "600",
                    fontSize: "20px",
                    fontFamily: "Inter",
                  }}
                >
                  KES {Number(0.0).toFixed(2)}
                </Typography>
                <Typography
                  sx={{
                    color: "#6C6C6C",
                    fontWeight: "400",
                    fontSize: "9px",
                    fontFamily: "Inter",
                  }}
                >
                  Saving Balance
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                paddingTop: "15px",
              }}
            >
              <hr
                style={{ width: "95%", borderColor: "#DCD9CE", opacity: "0.2" }}
              />
            </Box>
            {/* <Grid container>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Box sx={{ width: "100%" }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontWeight: "500",
                      fontSize: "10px",
                      fontFamily: "Inter",
                    }}
                  >
                    $36,526.00
                  </Typography>
                  <Typography
                    sx={{
                      color: "#6C6C6C",
                      fontWeight: "400",
                      fontSize: "9px",
                      fontFamily: "Inter",
                    }}
                  >
                    Copy trading
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Box sx={{ width: "80%" }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontWeight: "500",
                      fontSize: "10px",
                      fontFamily: "Inter",
                    }}
                  >
                    $36,526.00
                  </Typography>
                  <Typography
                    sx={{
                      color: "#6C6C6C",
                      fontWeight: "400",
                      fontSize: "9px",
                      fontFamily: "Inter",
                    }}
                  >
                    Savings
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4} sx={{ p: 2 }}>
                <Box sx={{ width: "80%" }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontWeight: "500",
                      fontSize: "10px",
                      fontFamily: "Inter",
                    }}
                  >
                    $36,526.00
                  </Typography>
                  <Typography
                    sx={{
                      color: "#6C6C6C",
                      fontWeight: "400",
                      fontSize: "9px",
                      fontFamily: "Inter",
                    }}
                  >
                    Stocks
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Box sx={{ width: "100%" }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontWeight: "500",
                      fontSize: "10px",
                      fontFamily: "Inter",
                    }}
                  >
                    $36,526.00
                  </Typography>
                  <Typography
                    sx={{
                      color: "#6C6C6C",
                      fontWeight: "400",
                      fontSize: "9px",
                      fontFamily: "Inter",
                    }}
                  >
                    Copy trading
                  </Typography>
                </Box>
              </Grid>
            </Grid> */}
          </Box>
          {article_data.map((item, index) => {
            return (
              <>
                <LandingCardContainer key={index} onClick={() => router.push(item.lnk)}>
                  <Image
                    src={item.image}
                    alt="profile"
                    width={140}
                    height={140}
                    priority
                    style={{ borderRadius: "10px" }}
                  />
                  <Box
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "7px",
                      justifyContent: "start",
                      alignItems: "start",
                      width: "100%",
                    }}
                  >
                    <span
                      className="sub-header"
                      style={{
                        fontSize: "14px",
                        color: "#415156",
                        fontWeight: "500",
                        fontFamily: "Inter",
                        width: "100%",
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="landing-text"
                      style={{
                        fontSize: "12px",
                        fontFamily: "Inter",
                        width: "100%",
                      }}
                    >
                      {item.description}
                    </span>
                    <BlueButton
                      sx={{
                        width: "auto",
                        fontWeight: "400",
                        fontSize: "12px",
                        height: "35px",
                        margin: "0",
                        paddingX: "14px",
                        "&:hover": {
                          backgroundColor: "#0063F5",
                        },
                      }}
                      onClick={() => {
                        router.push(item.lnk);
                      }}
                    >
                      View More
                    </BlueButton>
                  </Box>
                </LandingCardContainer>
                <br />
              </>
            );
          })}
      </DefaultLayout>
    </>
  );
}

export default Select;
