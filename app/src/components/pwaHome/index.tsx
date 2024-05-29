import React from "react";
import { Box } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import KNC from "../../../public/KNCLogo.svg";
import ATOM from "../../../public/ATOMLogo.svg";
import Crypt from "../../../public/CryptLogo.svg";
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
  currency: string;
  rate: string;
  percentage: string;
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
    currency: "KNC",
    rate: "$2.66",
    percentage: "+22.27%",
  },
  {
    image: ATOM,
    currency: "ATOM",
    rate: "$16.39",
    percentage: "+16.07%",
  },
  {
    image: Crypt,
    currency: "CRYPT",
    rate: "$0.66",
    percentage: "+10.7%",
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
              <Box>
                <Image src={data.image} height={40} width={40} alt="KNCLogo" />
              </Box>
              <RateTitle>
                {data.currency}{" "}
                <span className="currency-rate">{data.rate}</span>
              </RateTitle>
              <RateValue>{data.percentage}</RateValue>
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
