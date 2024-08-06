import React, { use, useEffect } from "react";
import {
  VContainer,
  VWrapper,
  VLogo,
  VContent,
  LearnMoreButton,
  PriceBox,
  CurrencyBox,
} from "./styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { CountryInfo } from "@/utils/ip-info";
import { useRouter } from "next/router";

interface ViewSectionProps {
  info: CountryInfo | null;
}

const ViewSection: React.FC<ViewSectionProps> = ({ info }) => {
  console.log("Info: ", info);
  const [countryCode, setCountryCode] = React.useState<string>("KES");
  const [countryCodeUSD, setCountryCodeUSD] = React.useState<string>("USD");
  const [exchangeRate, setExchangeRate] = React.useState<number>(129.34);
  const [ctrInfo, setctrInfo] = React.useState<CountryInfo | null>(null);
  const router = useRouter();

  const scrollToIcons = () => {
    const iconsSection = document.getElementById("icons-buttons");
    if (iconsSection) {
      iconsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    setctrInfo(info);

    console.log("CTR Info: ", ctrInfo);
  }, [router]);

  return (
    <VContainer>
      <VWrapper>
        <VLogo />
        <VContent>
          <CurrencyBox>
            <Image src="/dd.svg" height={3.7} width={9.9} alt="logo" />
            <Image
              src={info ? info.country?.url! : "/kf.svg"}
              width={29}
              height={24}
              alt="flag"
            />
          </CurrencyBox>

          <PriceBox>
            <Image src="/live16.gif" height={18} width={18} alt="logo" />
            <Typography
              sx={{
                color: "#FFF",
                fontWeight: 500,
                fontSize: "36px",
                fontFamily: "DM Sans",
              }}
            >
              {exchangeRate}
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "normal",
              }}
            >
              <span style={{ color: "#D6FC3E" }}>{countryCode}/</span> <br />
              <span style={{ color: "#FFF" }}>$ {countryCodeUSD}</span>
            </Typography>
          </PriceBox>
        </VContent>
        <LearnMoreButton onClick={scrollToIcons}>
          <Typography
            sx={{
              color: "#FFF",
              fontWeight: 500,
              fontSize: "10px",
              fontFamily: "DM Sans",
            }}
          >
            Learn More
          </Typography>
          <Image src="/ad.svg" height={47} width={47} alt="Arrow Down" />
        </LearnMoreButton>
      </VWrapper>
    </VContainer>
  );
};

export default ViewSection;
