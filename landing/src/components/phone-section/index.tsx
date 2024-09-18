import React from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { styled } from "@mui/system";
import Image from "next/image";
import {
  PhoneCard,
  PhoneCardWrapper,
  PhoneContainer,
  PhoneGrid,
  PhoneGrid2,
  PhoneTitle,
  PhoneTitle2,
  PhoneWrapper,
} from "./styles";
import { useRouter } from "next/router";

// const phoneData = [
//   {
//     title: "Wallet",
//     text: "Manage multiple currencies in one place. Access your crypto, Dollar and local currency wallets tailored to your country",
//     imgSrc: "/iphones.svg"
//   },
//   {
//     title: "Earn",
//     text: "Unlock money-making opportunities.Learn from experts and access guides on how to earn Dollars.",
//     imgSrc: "/iphones.svg"
//   },
//   {
//     title: "Swap",
//     text: "Experience seamless trading with our Instant Peer-to-Peer Swap feature.",
//     imgSrc: "/iphones.svg"
//   },
//   {
//     title: "Trade",
//     text: "Unlock the power of professional stock trading with our copy trading feature.",
//     imgSrc: "/iphones.svg"
//   }
// ];

const PhoneSection = () => {
  const router = useRouter();
  return (
    <>
      <PhoneContainer id="icons-buttons">
        <PhoneWrapper>
          <PhoneGrid>
            <PhoneTitle>
              {/* Earn, Trade & Grow */}
              <br />
              <span>
                <h1>Dollars In, Dollars Out.</h1>
              </span>
            </PhoneTitle>{" "}
            <PhoneTitle2>Earn, grow and trade dollars.</PhoneTitle2>
          </PhoneGrid>
          <br />
          {/* <br /> */}

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <Image
                    src="/icon-buttons/wallet.svg"
                    alt="Wallet Icon"
                    width={30}
                    height={30}
                  />
                  <h1>Wallet</h1>
                </Box>
                <p>
                  Manage multiple currencies in one place. Access your crypto,
                  Dollar and local currency.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              {/* <img src="dollar.svg" alt="iphones" /> */}
              <Image src="/dollar.svg" alt="dollars" width={301} height={356} />
            </PhoneCardWrapper>
          </PhoneCard>
          <br />

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <Image
                    src="/icon-buttons/earn.svg"
                    alt="Wallet Icon"
                    width={30}
                    height={30}
                  />
                  <h1>Earn</h1>
                </Box>
                <p>
                  Discover money-making opportunities. Learn from experts and
                  get access to guides on how to earn Dollars.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              {/* <img src="/graphic.svg" alt="iphones" /> */}
              <Image
                src="/graphic.svg"
                alt="graphic"
                width={301}
                height={332}
              />
            </PhoneCardWrapper>
          </PhoneCard>
          <br />
          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <Image
                    src="/icon-buttons/swap.svg"
                    alt="Wallet Icon"
                    width={30}
                    height={30}
                  />
                  <h1>Swap</h1>
                </Box>
                <p>
                  Swap your dollars for a variety of digital assets instantly
                  and securely.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              {/* <img src="/swap2.svg" alt="iphones" /> */}
              <Image src="/swap2.svg" alt="swap" width={243} height={324} />
            </PhoneCardWrapper>
          </PhoneCard>
          <br />

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <Image
                    src="/icon-buttons/trade.svg"
                    alt="Wallet Icon"
                    width={30}
                    height={30}
                  />
                  <h1>Trade</h1>
                </Box>
                <p>
                  Grow your Dollar balances through Trading with the best. Earn,
                  Swap, Transfer and copy trade like a pro.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              {/* <img src="/trade.svg" alt="iphones" /> */}
              <Image src="/trade.svg" alt="trade" width={243} height={339} />
            </PhoneCardWrapper>
          </PhoneCard>
        </PhoneWrapper>

        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "50px",
          }}
        >
          <StartButton
            onClick={() =>
              router.push("https://app.dollarapp.me/?action=login")
            }
          >
            Get Started
          </StartButton>
        </Box>
      </PhoneContainer>
    </>
  );
};

export default PhoneSection;

const StartButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#D6FC3E",
  // not capitalaizing texts
  textTransform: "none",
  width: "305px",
  height: "50px",
  borderRadius: "8px",
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "14px",
  color: "#131316",
  cursor: "pointer",
  // hover
  "&:hover": {
    background: "#D6FC3E",
    // color: "#fff",
  },
});
