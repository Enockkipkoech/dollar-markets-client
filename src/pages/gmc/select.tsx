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
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Save and earn",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "OTC Exchange",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Stock Trading",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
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
              Dollar App savings account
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
                  height={41}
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
                  $789,996.00
                </Typography>
                <Typography
                  sx={{
                    color: "#6C6C6C",
                    fontWeight: "400",
                    fontSize: "9px",
                    fontFamily: "Inter",
                  }}
                >
                  $789,996.00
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
                      fontSize: "12px",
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
              <Grid item xs={3} sx={{ p: 2 }}>
                <Box sx={{ width: "80%" }}>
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
                      fontSize: "12px",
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
            </Grid>
          </Box>
          {article_data.map((item, index) => {
            return (
              <>
                <LandingCardContainer key={index}>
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
                      gap: "7px",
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
                        fontFamily: "Inter",
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="landing-text"
                      style={{ fontSize: "12px", fontFamily: "Inter" }}
                    >
                      Mimic our pro expert traders, earn with Dollar App... Easy
                      follow, smart trades.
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
                        router.push("/copytrading/home");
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
        </Box>
      </DefaultLayout>
    </>
  );
}

export default Select;
