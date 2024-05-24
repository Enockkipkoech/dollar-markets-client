import React, { useEffect, useState } from "react";
import Image from "next/image";
import DefaultLayout from "../layouts";
import { Box, CircularProgress, Typography, styled } from "@mui/material";
import { BigWhiteTypo, CardWhiteTypo } from "@/styles/Typos";
import { BlueButton, WhiteButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { ProTraderCard } from "@/styles/traders-styles";
import { FlexRow, SliderContainer } from "@/styles/landing-styles";
import { useRouter } from "next/router";
import {
  ArticleCategoryDescription,
  SubTitle
} from "@/pages/Content/Read/[title]";
import { GET_CRYPTO_RATES } from "@/queries/rates";
import { useQuery } from "@apollo/client";
interface CryptoRate {
  id: string;
  market: string;
  price: number;
  percentageChange: number;
}

const TimeText = styled(Typography)({
  fontSize: "9px",
  fontWeight: "400",
  color: "#777777",
  lineHeight: "10px",
  marginBottom: "5px"
});

const ButtonStyle = styled(Box)({
  background: "#F0F0F0",
  color: "#16930C",
  borderRadius: "4px",
  fontSize: "10px",
  fontWeight: "400",
  padding: "2px 4px",
  fontFamily: "Inter",
  cursor: "pointer"
});

const Explore = () => {
  const {
    data: RatesCountries,
    refetch: refetchCryptoRates,
    loading: cryptoRatesLoading,
    error: cryptoRatesError
  } = useQuery(GET_CRYPTO_RATES);
  // const [cryptoRates, setCryptoRates] = useState<CryptoRate[]>([]);

  const router = useRouter();
  const image = "https://source.unsplash.com/100x100";
  // useEffect(() => {
  //   if (RatesCountries && RatesCountries.RatesCountries) {
  //     setCryptoRates(RatesCountries.cryptoRate);
  //   }
  //   refetchCryptoRates();
  // }, [RatesCountries]);

  if (cryptoRatesLoading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50%"
        }}
      >
        <CircularProgress />
      </Box>
    );
  if (cryptoRatesError) return <p>Error </p>;

  const cryptodata = RatesCountries.cryptoRates;
  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", mt: "4%" }}>
        <Box sx={{ background: "#F8F9FA", p: "2%" }}>
          <Box
            sx={{
              background: "#0063F5",
              borderRadius: "12px",
              p: "5%",
              backgroundImage: `url("/gmc_frame.png")`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center"
            }}
          >
            <CardWhiteTypo>Welcome,</CardWhiteTypo>
            <BigWhiteTypo sx={{ mt: "4%" }}>
              Dollar Markets Savings Account
            </BigWhiteTypo>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: "4%"
              }}
            >
              <Image src="/dollar.png" width={74} height={41} alt="" />
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            paddingLeft: "2%",
            marginTop: "10px",
            paddingX: "10px"
          }}
        >
          <SliderContainer>
            {cryptodata.map((item: CryptoRate) => (
              <ProTraderCard
                key={item.id}
                sx={{
                  width: "400px",
                  padding: "10px 7px"
                }}
              >
                <FlexRow>
                  <span className="number-text">
                    {item.price.toLocaleString("en-US")}
                  </span>
                  <img src="/landing/icon.svg" alt="profile" />
                </FlexRow>
                <FlexRowItems style={{ marginTop: "6px", gap: "25px" }}>
                  <span className="btc-text">{item.market}</span>
                  <span
                    className="deviation-text"
                    style={{
                      color:
                        item.percentageChange > 0 ? "deviation-text" : "#DD4B4B"
                    }}
                  >
                    {item.percentageChange > 0 ? "+" : "-"}
                    {item.percentageChange}%
                  </span>
                </FlexRowItems>
                <FlexRow style={{ marginTop: "1rem" }}>
                  {item.percentageChange > 0 ? (
                    <img src="/landing/trade-graph.svg" alt="" />
                  ) : (
                    <img src="/landing/trade-graph2.svg" alt="" />
                  )}
                </FlexRow>
              </ProTraderCard>
            ))}
          </SliderContainer>
        </Box>

        <Box sx={{ paddingLeft: "2%", mt: "3%" }}>
          <Box
            style={{
              marginTop: "50px",
              fontSize: "14px",
              fontWeight: "500",
              color: "#0063F5",
              textAlign: "left",
              width: "100%",
              fontFamily: "Inter",
              marginBottom: "20px",
              border: "none"
            }}
          >
            Top Traders
          </Box>

          <SliderContainer>
            <ProTraderCard style={{ width: "50px !important", border:"1px solid red" }}>
              <Box className="trader" sx={{ minHeight: "32px" }}>
                <FlexRowItems>
                  <img src={image} alt="profile" />
                  <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                    <Box className="name">Daniel</Box>
                    <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                      <Box className="followers">10 followers</Box>
                      <div className="gray-tag-box">
                        <span className="green_text">89.65%</span>
                      </div>
                    </FlexRowItems>
                  </FlexColumnItems>
                </FlexRowItems>
                {/* <BlueButton
                  sx={{
                    width: "52px",
                    m: 0,
                    height: "100%",
                    ":hover": { background: "#0063F5" }
                  }}
                  onClick={() => router.push("/copytrading/super")}
                >
                  View
                </BlueButton> */}
              </Box>

              <FlexRowItems
                sx={{
                  height: "50px",
                  alignItems: "center",
                  padding: "0 10px",
                  justifyContent: "space-between"
                }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "9px" }}>ROI</span>
                    <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    3 months
                    </span>
                  </FlexRowItems>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                {/*TODO: implement a line & area chart*/}
                <Box sx={{ width: "152px", height: "40px" }}>
                  <img src="/traders/graphs.svg" alt="" />
                </Box>
              </FlexRowItems>

              <FlexRowItems
                sx={{
                  padding: "0 10px",
                  justifyContent: "space-between",
                  mt: "15px"
                }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "9px" }}>ROI</span>
                    <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                      24hrs
                    </span>
                  </FlexRowItems>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span style={{ fontSize: "9px" }}>Drawdown</span>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span style={{ fontSize: "9px" }}>AUM</span>
                  <span className="green_text">KES 6,500.00</span>
                </FlexColumnItems>
              </FlexRowItems>
            </ProTraderCard>
            <ProTraderCard style={{ width: "350px !important", border:"1px solid red" }}>
              <Box className="trader" sx={{ minHeight: "32px" }}>
                <FlexRowItems>
                  <img src={image} alt="profile" />
                  <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                    <Box className="name">Daniel</Box>
                    <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                      <Box className="followers">10 followers</Box>
                      <div className="gray-tag-box">
                        <span className="green_text">89.65%</span>
                      </div>
                    </FlexRowItems>
                  </FlexColumnItems>
                </FlexRowItems>
                {/* <BlueButton
                  sx={{
                    width: "52px",
                    m: 0,
                    height: "100%",
                    ":hover": { background: "#0063F5" }
                  }}
                  onClick={() => router.push("/copytrading/super")}
                >
                  View
                </BlueButton> */}
              </Box>

              <FlexRowItems
                sx={{
                  height: "50px",
                  alignItems: "center",
                  padding: "0 10px",
                  justifyContent: "space-between"
                }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "9px" }}>ROI</span>
                    <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    3 months
                    </span>
                  </FlexRowItems>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                {/*TODO: implement a line & area chart*/}
                <Box sx={{ width: "152px", height: "40px" }}>
                  <img src="/traders/graphs.svg" alt="" />
                </Box>
              </FlexRowItems>

              <FlexRowItems
                sx={{
                  padding: "0 10px",
                  justifyContent: "space-between",
                  mt: "15px"
                }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "9px" }}>ROI</span>
                    <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                      24hrs
                    </span>
                  </FlexRowItems>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span style={{ fontSize: "9px" }}>Drawdown</span>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span style={{ fontSize: "9px" }}>AUM</span>
                  <span className="green_text">KES 6,500.00</span>
                </FlexColumnItems>
              </FlexRowItems>
            </ProTraderCard>
            <ProTraderCard style={{ width: "350px !important", border:"1px solid red" }}>
              <Box className="trader" sx={{ minHeight: "32px" }}>
                <FlexRowItems>
                  <img src={image} alt="profile" />
                  <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                    <Box className="name">Daniel</Box>
                    <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                      <Box className="followers">10 followers</Box>
                      <div className="gray-tag-box">
                        <span className="green_text">89.65%</span>
                      </div>
                    </FlexRowItems>
                  </FlexColumnItems>
                </FlexRowItems>
                {/* <BlueButton
                  sx={{
                    width: "52px",
                    m: 0,
                    height: "100%",
                    ":hover": { background: "#0063F5" }
                  }}
                  onClick={() => router.push("/copytrading/super")}
                >
                  View
                </BlueButton> */}
              </Box>

              <FlexRowItems
                sx={{
                  height: "50px",
                  alignItems: "center",
                  padding: "0 10px",
                  justifyContent: "space-between"
                }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "9px" }}>ROI</span>
                    <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    3 months
                    </span>
                  </FlexRowItems>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                {/*TODO: implement a line & area chart*/}
                <Box sx={{ width: "152px", height: "40px" }}>
                  <img src="/traders/graphs.svg" alt="" />
                </Box>
              </FlexRowItems>

              <FlexRowItems
                sx={{
                  padding: "0 10px",
                  justifyContent: "space-between",
                  mt: "15px"
                }}
              >
                <FlexColumnItems sx={{ gap: "5px" }}>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <span style={{ fontSize: "9px" }}>ROI</span>
                    <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                      24hrs
                    </span>
                  </FlexRowItems>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span style={{ fontSize: "9px" }}>Drawdown</span>
                  <span className="green_text">+75.5%</span>
                </FlexColumnItems>

                <FlexColumnItems sx={{ gap: "5px" }}>
                  <span style={{ fontSize: "9px" }}>AUM</span>
                  <span className="green_text">KES 6,500.00</span>
                </FlexColumnItems>
              </FlexRowItems>
            </ProTraderCard>
          </SliderContainer>
        </Box>
        <Box sx={{ background: "#F8F9FA", p: "4%", mt: "2%" }}>
          <Box
            style={{
              marginTop: "50px",
              fontSize: "14px",
              fontWeight: "500",
              color: "#0063F5",
              textAlign: "left",
              width: "100%",
              fontFamily: "Inter"
            }}
          >
            Trends
          </Box>
          <br />

          <Box>
            {/* TODO:creating tabs containg three heading, "All, Binance, USD?JPY" */}
            All
          </Box>
          <hr />
          <br />
          <SubTitle>Italy trade balance EU dipped from previous </SubTitle>
          <br />
          <TimeText>FtxStreet Team. Apr 16:02 EAT</TimeText>
          <Box sx={{ textAlign: "center" }}>
            <img src="/mic.svg" alt="profile" style={{ width: "100%" }} />
          </Box>
          <br />
          <ArticleCategoryDescription>
            Podcasts come in various formats, including interviews, solo
            monologues, panel discussions, and narrative storytelling.
            Experiment with different formats to find what resonates most with
            you.
          </ArticleCategoryDescription>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              marginTop: "10px",
              marginBottom: "10px",
              gap: "10px"
            }}
          >
            <ButtonStyle>Copy Trading</ButtonStyle>
            <ButtonStyle>Save to earn</ButtonStyle>
            <ButtonStyle>Locked Saving</ButtonStyle>
          </Box>
          <hr />
          <br />
          <SubTitle>Italy trade balance EU dipped from previous </SubTitle>
          <br />
          <TimeText>FtxStreet Team. Apr 16:02 EAT</TimeText>
          <Box sx={{ textAlign: "center" }}>
            <img src="/mic.svg" alt="profile" style={{ width: "100%" }} />
          </Box>
          <br />
          <ArticleCategoryDescription>
            Podcasts come in various formats, including interviews, solo
            monologues, panel discussions, and narrative storytelling.
            Experiment with different formats to find what resonates most with
            you.
          </ArticleCategoryDescription>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              marginTop: "10px",
              marginBottom: "10px",
              gap: "10px"
            }}
          >
            <ButtonStyle>Copy Trading</ButtonStyle>
            <ButtonStyle>Save to earn</ButtonStyle>
            <ButtonStyle>Locked Saving</ButtonStyle>
          </Box>
          <hr />
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Explore;
