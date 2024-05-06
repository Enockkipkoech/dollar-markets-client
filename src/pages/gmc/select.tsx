import DefaultLayout from "@/components/layouts";
import React from "react";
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
      title: "Copy trading",
      description:
        "Mimic our pro expert traders, earn with dollar markets... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Copy trading",
      description:
        "Mimic our pro expert traders, earn with dollar markets... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Copy trading",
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
          <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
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
              <LandingCardContainer>
                <img
                  src="/landing/image.png"
                  alt="profile"
                  style={{ width: "80px", height: "80px" }}
                />
                <Box
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    justifyContent: "start",
                    alignItems: "start",
                    // height: "100%",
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
                    Copy trading
                  </span>
                  <span className="landing-text" style={{ fontSize: "12px" }}>
                    Mimic our pro expert traders, earn with dollar markets...
                    Easy follow, smart trades.
                  </span>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="caption"
                      style={{
                        fontSize: "9px",
                        background: "#F0F0F0",
                        color: "#16930C",
                        padding: "4px",
                        borderRadius: "5px",
                        fontWeight: "500",
                        marginRight: "10px",
                      }}
                    >
                      Learn more
                    </Typography>
                    <Typography
                      variant="caption"
                      style={{
                        fontSize: "9px",
                        background: "#F0F0F0",
                        color: "#16930C",
                        padding: "4px",
                        borderRadius: "5px",
                        fontWeight: "500",
                        marginRight: "10px",
                      }}
                    >
                      Learn more
                    </Typography>

                    <Typography
                      variant="caption"
                      style={{
                        fontSize: "9px",
                        background: "#F0F0F0",
                        color: "#16930C",
                        padding: "4px",
                        borderRadius: "5px",
                        fontWeight: "500",
                        marginRight: "10px",
                      }}
                    >
                      Learn more
                    </Typography>
                  </Box>
                </Box>
              </LandingCardContainer>
            );
          })}
        </Box>
        <BlueButton
          sx={{
            position: "absolute",
            bottom: 65,
            margin: "auto",
            width: "95%",
            ml: "2.5%",
          }}
        >
          Grow $$
        </BlueButton>
      </DefaultLayout>
    </>
  );
}

export default Select;
