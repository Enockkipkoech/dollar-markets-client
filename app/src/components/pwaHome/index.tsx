import React from "react";
import { Box } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import KNC from "../../../public/KNCLogo.svg";
import ATOM from "../../../public/ATOMLogo.svg";
import Profile from "../../../public/profil.png";
import {
  CurrencyBox,
  CurrencyCard,
  CurrencyCards,
  CurrencyContainer,
  CurrencyTitle,
  MoneyCard,
  MoneySubTitle,
  MoneyTitle,
  ProfileCard,
  RateTitle,
  RateValue,
} from "@/styles/pwa-styles";

interface PWADataType {
  image: StaticImageData;
  title: string;
  content: string;
}

interface CurrencyDataType {
  image: StaticImageData;
  title: string;
  text: string;
  subTitle: string;
}

const PWAData: PWADataType[] = [
  {
    image: KNC,
    title: "Copy Trading",
    content: "Invest Like a Pro: Copy expert trades to maximize your returns",
  },
  {
    image: ATOM,
    title: "IP2P",
    content: "Invest Like a Pro: Copy expert trades to maximize your returns",
  },
  {
    image: ATOM,
    title: "IP2P",
    content: "Invest Like a Pro: Copy expert trades to maximize your returns",
  },
];

const CurrencyData: CurrencyDataType[] = [
  {
    image: Profile,
    title: "Learn To",
    text: "Earn",
    subTitle: "Learn an income-generating skill from industry experts",
  },
  {
    image: Profile,
    title: "Learn To",
    text: "Earn",
    subTitle: "Learn an income-generating skill from industry experts",
  },
];

const PWAPage: React.FC = () => {
  return (
    <CurrencyContainer sx={{ mt: "1rem", mb: "1.5rem" }}>
      <CurrencyBox>
        <CurrencyTitle>Grow Money</CurrencyTitle>
        <CurrencyCards>
          {PWAData.map((data, index) => (
            <CurrencyCard key={index}>
              <Box
                sx={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "center",
                  alignItems: "center",
                  pb: "5px",
                }}
              >
                <Box>
                  <Image
                    src={data.image}
                    height={40}
                    width={40}
                    alt="KNCLogo"
                  />
                </Box>
                <RateTitle>{data.title} </RateTitle>
              </Box>
              <RateValue>{data.content}</RateValue>
            </CurrencyCard>
          ))}
        </CurrencyCards>
      </CurrencyBox>
      <CurrencyBox>
        <CurrencyTitle>Make Money</CurrencyTitle>
        <CurrencyCards>
          {CurrencyData.map((data, index) => (
            <MoneyCard key={index} sx={{ boxShadow: 2 }}>
              <ProfileCard>
                <Box
                  sx={{
                    borderRadius: "10%",
                    overflow: "hidden",
                    width: 100,
                    height: 100,
                  }}
                >
                  <Image
                    src={data.image}
                    height={100}
                    width={100}
                    alt="person"
                  />
                </Box>
              </ProfileCard>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  width: "200px",
                }}
              >
                <MoneyTitle>
                  {data.title}{" "}
                  <span className="currency-earn">{data.text}</span>:{" "}
                  <span className="currency-subTitle">{data.subTitle}</span>
                </MoneyTitle>
                <MoneySubTitle>
                  Recommend Dollar App to Your friends.
                </MoneySubTitle>
              </Box>
            </MoneyCard>
          ))}
        </CurrencyCards>
      </CurrencyBox>
    </CurrencyContainer>
  );
};

export default PWAPage;
