import React from "react";
import DefaultLayout from "@/components/layouts";
import Image from "next/image";
import { Box, Button, Grid, Typography, styled } from "@mui/material";
import { BlueButton, WhiteButton } from "@/styles/Buttons";
import { LandingCardContainer } from "@/styles/landing-styles";
import router from "next/router";
import { CardWhiteTypo, BigWhiteTypo } from "@/styles/Typos";

function Select() {
  const article_data = [
    {
      title: "Copy trading",
      description:
        "Mimic our pro expert traders, earn with dollar markets... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Save and earn",
      description:
        "Mimic our pro expert traders, earn with dollar markets... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "OTC Exchange",
      description:
        "Mimic our pro expert traders, earn with dollar markets... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Stock Trading",
      description:
        "Mimic our pro expert traders, earn with dollar markets... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
  ];
  return (
    <>
      <DefaultLayout>
        <Box sx={{ width: "95%", margin: "auto" }}>
          <br />
          <Box
            sx={{
              background: "#0063F5",
              borderRadius: "12px",
              p: "5%",
              backgroundImage: `url("/gmc_frame.png")`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          >
            <CardWhiteTypo>Welcome,</CardWhiteTypo>
            <BigWhiteTypo sx={{ mt: "4%" }}>
              Dollar Markets savings account
            </BigWhiteTypo>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: "4%",
              }}
            >
              <WhiteButton sx={{ height: "30px", alignSelf: "self-end" }}>
                Save and earn
              </WhiteButton>
              <Image src="/dollar.png" width={74} height={41} alt="" />
            </Box>
          </Box>
          <br />
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ width: "20%" }}>
              <Image
                src="/dollarmarketsmini.svg"
                width={74}
                height={41}
                alt=""
              />
            </Box>
            <Box sx={{ width: "80%" }}>
              <Typography
                sx={{ color: "#0063F5", fontWeight: "600", fontSize: "20px" }}
              >
                $789,996.00
              </Typography>
              <Typography
                sx={{ color: "#6C6C6C", fontWeight: "400", fontSize: "9px" }}
              >
                $789,996.00
              </Typography>
            </Box>
          </Box>
          <Grid container>
            <Grid item xs={3} sx={{ p: 2 }}>
              <Box sx={{ width: "100%" }}>
                <Typography
                  sx={{
                    color: "#0063F5",
                    fontWeight: "500",
                    fontSize: "12px",
                    fontFamily: "Inter",
                  }}
                >
                  $36,526.00
                </Typography>
                <Typography
                  sx={{ color: "#6C6C6C", fontWeight: "400", fontSize: "9px" }}
                >
                  Copy trading
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={3} sx={{ p: 2 }}>
              <Box sx={{ width: "80%" }}>
                <Typography
                  sx={{ color: "#0063F5", fontWeight: "600", fontSize: "12px" }}
                >
                  $36,526.00
                </Typography>
                <Typography
                  sx={{ color: "#6C6C6C", fontWeight: "400", fontSize: "9px" }}
                >
                  Savings
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={3} sx={{ p: 2 }}>
              <Box sx={{ width: "80%" }}>
                <Typography
                  sx={{ color: "#0063F5", fontWeight: "600", fontSize: "12px" }}
                >
                  $36,526.00
                </Typography>
                <Typography
                  sx={{ color: "#6C6C6C", fontWeight: "400", fontSize: "9px" }}
                >
                  Stocks
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={3} sx={{ p: 2 }}>
              <Box sx={{ width: "100%" }}>
                <Typography
                  sx={{ color: "#0063F5", fontWeight: "600", fontSize: "12px" }}
                >
                  $36,526.00
                </Typography>
                <Typography
                  sx={{ color: "#6C6C6C", fontWeight: "400", fontSize: "9px" }}
                >
                  Copy trading
                </Typography>
              </Box>
            </Grid>
          </Grid>
          {article_data.map((item, index) => {
            return (
              <>
                <LandingCardContainer>
                  <Image
                    src="/landing/image.png"
                    alt="profile"
                    width={140}
                    height={140}
                    priority
                  />
                  <Box
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                      justifyContent: "start",
                      alignItems: "start",
                    }}
                  >
                    <span
                      className="sub-header"
                      style={{
                        fontSize: "14px",
                        color: "#415156",
                        fontWeight: "500",
                      }}
                    >
                      {item.title}
                    </span>
                    <span className="landing-text" style={{ fontSize: "12px" }}>
                      Mimic our pro expert traders, earn with dollar markets...
                      Easy follow, smart trades.
                    </span>
                    <Box sx={{}}>
                      <BlueButton
                        sx={{ width: "100%" }}
                        onClick={() => {
                          router.push("/copytrading");
                        }}
                      >
                        View More
                      </BlueButton>
                    </Box>
                  </Box>
                </LandingCardContainer>
                <br />
              </>
            );
          })}
        </Box>
      </DefaultLayout>
    </>
  );
}

export default Select;
