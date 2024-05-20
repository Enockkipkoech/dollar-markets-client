import React from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  AdCard,
  AdContainer,
  BuySellBtn,
  BuySellTab,
  BuySellTabsWrapper,
  Ip2pContainer,
  ItemsSelectBox,
} from "@/styles/instant-styles";
import { Box } from "@mui/material";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import VerifiedIcon from "@mui/icons-material/Verified";

const Ip2p = () => {
  const [tab, setTab] = React.useState("Buy");
  const isBuy = tab === "Buy";

  return (
    <DefaultLayout>
      <Ip2pContainer>
        <h1>P2P</h1>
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
        <ItemsSelectBox></ItemsSelectBox>
        <AdContainer>
          <AdCard>
            <FlexRowItems sx={{ alignItems: "center" }}>
              <Box className="ad-user-icon">
                <img src="https://source.unsplash.com/1000x1000/?lady" alt="" />
              </Box>
              <header>Yung Ray</header>
              <VerifiedIcon
                sx={{
                  display: "flex",
                  fontSize: "8px",
                  color: "#175CE1",
                  ml: "2px",
                }}
              />
            </FlexRowItems>
            <FlexRowItems
              sx={{
                alignItems: "center",
                marginTop: "5px",
                justifyContent: "space-between",
              }}
            >
              <Box className="desc">
                <p>122 Trades</p>|<p>Completion 99%</p>|
                <p>
                  <AccessTimeFilledIcon sx={{ fontSize: "8px" }} />5 min
                </p>
              </Box>
              <Box className="instant-pay-tag">instant</Box>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
              <FlexColumnItems sx={{ gap: "2px" }}>
                <Box className="amount">KES 131.45</Box>
                <Box className="grayFade">
                  Available: <span>20.000 USDT</span>
                </Box>
                <Box className="grayFade">
                  Available: <span>20.000 USDT</span>
                </Box>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "2px", alignItems: "flex-end" }}>
                <BuySellBtn sx={{ background: isBuy ? "" : "#EF454A" }}>
                  {isBuy ? "Buy" : "Sell"}
                </BuySellBtn>
                <Box className="grayFade">MPESA</Box>
              </FlexColumnItems>
            </FlexRowItems>
          </AdCard>

          <AdCard>
            <FlexRowItems sx={{ alignItems: "center" }}>
              <Box className="ad-user-icon">
                <img src="https://source.unsplash.com/1000x1000/?lady" alt="" />
              </Box>
              <header>Yung Ray</header>
              <VerifiedIcon
                sx={{
                  display: "flex",
                  fontSize: "8px",
                  color: "#175CE1",
                  ml: "2px",
                }}
              />
            </FlexRowItems>
            <FlexRowItems
              sx={{
                alignItems: "center",
                marginTop: "5px",
                justifyContent: "space-between",
              }}
            >
              <Box className="desc">
                <p>122 Trades</p>|<p>Completion 99%</p>|
                <p>
                  <AccessTimeFilledIcon sx={{ fontSize: "8px" }} />5 min
                </p>
              </Box>
              <Box className="instant-pay-tag">instant</Box>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
              <FlexColumnItems sx={{ gap: "2px" }}>
                <Box className="amount">KES 131.45</Box>
                <Box className="grayFade">
                  Available: <span>20.000 USDT</span>
                </Box>
                <Box className="grayFade">
                  Available: <span>20.000 USDT</span>
                </Box>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "2px", alignItems: "flex-end" }}>
                <BuySellBtn sx={{ background: isBuy ? "" : "#EF454A" }}>
                  {isBuy ? "Buy" : "Sell"}
                </BuySellBtn>
                <Box className="grayFade">MPESA</Box>
              </FlexColumnItems>
            </FlexRowItems>
          </AdCard>

          <AdCard>
            <FlexRowItems sx={{ alignItems: "center" }}>
              <Box className="ad-user-icon">
                <img src="https://source.unsplash.com/1000x1000/?lady" alt="" />
              </Box>
              <header>Yung Ray</header>
              <VerifiedIcon
                sx={{
                  display: "flex",
                  fontSize: "8px",
                  color: "#175CE1",
                  ml: "2px",
                }}
              />
            </FlexRowItems>
            <FlexRowItems
              sx={{
                alignItems: "center",
                marginTop: "5px",
                justifyContent: "space-between",
              }}
            >
              <Box className="desc">
                <p>122 Trades</p>|<p>Completion 99%</p>|
                <p>
                  <AccessTimeFilledIcon sx={{ fontSize: "8px" }} />5 min
                </p>
              </Box>
              <Box className="instant-pay-tag">instant</Box>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
              <FlexColumnItems sx={{ gap: "2px" }}>
                <Box className="amount">KES 131.45</Box>
                <Box className="grayFade">
                  Available: <span>20.000 USDT</span>
                </Box>
                <Box className="grayFade">
                  Available: <span>20.000 USDT</span>
                </Box>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "2px", alignItems: "flex-end" }}>
                <BuySellBtn sx={{ background: isBuy ? "" : "#EF454A" }}>
                  {isBuy ? "Buy" : "Sell"}
                </BuySellBtn>
                <Box className="grayFade">MPESA</Box>
              </FlexColumnItems>
            </FlexRowItems>
          </AdCard>
        </AdContainer>
      </Ip2pContainer>
    </DefaultLayout>
  );
};

export default Ip2p;
