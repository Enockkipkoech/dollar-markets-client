import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { OurProTradersWrapper, ProTraderCard } from "@/styles/traders-styles";
import { useRouter } from "next/router";

//custom image url
const image = "https://source.unsplash.com/1000x1000/?man";

const OurProTraders = () => {
  const router = useRouter();
  return (
    <DefaultLayout pageTitle="Dollar Markets Pro | trader">
      <OurProTradersWrapper>
        <h1>Our pro traders</h1>

        <Box
          id="trader-card-wrapper"
          sx={{
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            gap: "20px",
            marginTop: "25px",

            //hide scrollbar
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <ProTraderCard>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">John Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text">10%</span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" },
                }}
                onClick={() => router.push("/copytrading/tradeSingle")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between",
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

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px",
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

          <ProTraderCard>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">Will Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text">10%</span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" },
                }}
                onClick={() => router.push("/copytrading/tradeSingle")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between",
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

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px",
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

          <ProTraderCard>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">Smith Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text">10%</span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" },
                }}
                onClick={() => router.push("/copytrading/tradeSingle")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between",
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

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px",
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

          <ProTraderCard>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">Smith Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text">10%</span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" },
                }}
                onClick={() => router.push("/copytrading/tradeSingle")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between",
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

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px",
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

          <ProTraderCard>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">Smith Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text">10%</span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" },
                }}
                onClick={() => router.push("/copytrading/tradeSingle")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between",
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

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px",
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
        </Box>
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default OurProTraders;
