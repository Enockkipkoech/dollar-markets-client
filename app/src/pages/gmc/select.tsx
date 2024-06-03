import React, {useState} from "react";
import DefaultLayout from "@/components/layouts";
import Image from "next/image";
import { Box, Button, Grid, Typography, styled } from "@mui/material";
import { BlueButton, WhiteButton } from "@/styles/Buttons";
import { LandingButton, LandingCardContainer } from "@/styles/landing-styles";
import router from "next/router";
import { CardWhiteTypo, BigWhiteTypo } from "@/styles/Typos";
import OtpModal from "@/components/modals/otpModal";
import Cookies from "js-cookie";

function Select() {
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const article_data = [
    {
      title: "ip2p",
      description:
        "Instant p2p, users can easily onramp and offramp digital assets by engagin in dollarapp's ip2p. Choose from multiple vendors for the best rates and deals.",
      image: "https://source.unsplash.com/1000x1000/?binance",
      lnk: "/instant-pay/ip2p",
    },
  ];
  console.log(Cookies.get("token"))

  return (
    <>
              <OtpModal
            isOtpModalOpen={open}
            onClose={toggleDrawer(false)}
            onOpen={toggleDrawer(true)}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            OtpValue={OtpValue}
            setOtpValue={setOtpValue}
            ButtonTitle="Continue"
          />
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
              Grow your Money
            </BigWhiteTypo>
            <Box
              sx={{
                // display: "flex",
                justifyContent: "space-between",
                mt: "4%",
              }}
            >
              <Image src="/dollar.png" width={74} height={41} alt="" />
              <LandingButton onClick={toggleDrawer(true)} sx={{width:"100%"}}>
              Get Started
            </LandingButton>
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
                <LandingCardContainer key={index}>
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
                        router.push("/instant-pay/ip2p");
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
