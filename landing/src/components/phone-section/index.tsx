import React from "react";
import { Box, Grid, Typography } from "@mui/material";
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

const phoneData = [
  {
    title: "Wallet",
    text: "Manage multiple currencies in one place. Access your crypto, Dollar and local currency wallets tailored to your country",
    imgSrc: "/iphones.svg",
  },
  {
    title: "Earn",
    text: "Unlock money-making opportunities.Learn from experts and access guides on how to earn Dollars.",
    imgSrc: "/iphones.svg",
  },
  {
    title: "Swap",
    text: "Experience seamless trading with our Instant Peer-to-Peer Swap feature.",
    imgSrc: "/iphones.svg",
  },
  {
    title: "Trade",
    text: "Unlock the power of professional stock trading with our copy trading feature.",
    imgSrc: "/iphones.svg",
  },
];

const PhoneSection = () => {
  return (
    <>
      <PhoneContainer>
        <PhoneWrapper>
          <PhoneGrid>
            <PhoneTitle>
              Earn, Trade & Grow
              <br />
              <span>
                Your <h1>Dollars</h1>
              </span>
            </PhoneTitle>{" "}
            <PhoneTitle2>
              The power to create wealth is in your hands. Make, grow & securely
              store assets, while trading currencies enables instant, efficient
              transactions.
            </PhoneTitle2>
          </PhoneGrid>
          <br />
          <br />
          <br />

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <h1>Wallet</h1>
                <p>
                  Manage multiple currencies in one place. Access your crypto,
                  Dollar and local currency{" "}
                </p>
              </PhoneGrid2>
              <br />
              <br />

              <img src="/iphones.svg" alt="iphones" />
            </PhoneCardWrapper>
          </PhoneCard>
          <br />
          <br />
          <br />
          <br />
          <br />

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <h1>Earn</h1>
                <p>
                  Unlock money-making opportunities. Learn from experts and
                  access guides on how to earn Dollars.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              <img src="/iphoneE.svg" alt="iphones" />
            </PhoneCardWrapper>
          </PhoneCard>
          <br />
          <br />
          <br />
          <br />
          <br />

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <h1>Swap</h1>
                <p>
                  Experience seamless trading with our Instant Peer-to-Peer Swap
                  feature.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              <img src="/iphoneS.svg" alt="iphones" />
            </PhoneCardWrapper>
          </PhoneCard>
          <br />
          <br />
          <br />
          <br />

          <PhoneCard>
            <PhoneCardWrapper>
              <PhoneGrid2>
                <h1>Trade</h1>
                <p>
                  Unlock the power of professional stock trading with our copy
                  trading feature.
                </p>
              </PhoneGrid2>
              <br />
              <br />

              <img src="/iphonesT.svg" alt="iphones" />
            </PhoneCardWrapper>
          </PhoneCard>
        </PhoneWrapper>
      </PhoneContainer>
    </>
  );
};

export default PhoneSection;
