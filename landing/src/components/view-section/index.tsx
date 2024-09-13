import React, { useEffect } from "react";
import {
  VContainer,
  VWrapper,
  VLogo,
  VContent,
  LearnMoreButton,
  PriceBox,
  CurrencyBox,
  BackgroundImage,
} from "./styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { CountryInfo } from "@/utils/ip-info";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { CURRENCY_RATES_CONVERTER } from "../../../queries/rates";
import { formattedNumber } from "@/utils/common";

interface ViewSectionProps {
  info: CountryInfo | null;
}

/**
 * @param param0
 * @returns
 */

const ViewSection: React.FC<ViewSectionProps> = ({ info }) => {
  // console.log("Info: ", info);
  const [countryCode, setCountryCode] = React.useState<string>("KES");
  const [countryCodeUSD, setCountryCodeUSD] = React.useState<string>("USD");
  const [exchangeRate, setExchangeRate] = React.useState<number>(129.34);
  const [ctrInfo, setctrInfo] = React.useState<CountryInfo | null>(null);
  const router = useRouter();

  function toOneDecimalPlaceWithoutRounding(number) {
    // Convert the number to a string
    let numStr = number.toString();

    // Find the position of the decimal point
    let decimalIndex = numStr.indexOf(".");

    // If there's no decimal point, return the number as is
    if (decimalIndex === -1) {
      return number;
    }

    // Extract the portion of the string up to one digit after the decimal point
    let truncatedStr = numStr.slice(0, decimalIndex + 2);

    // Convert the truncated string back to a number
    return Number(truncatedStr);
  }

  const scrollToIcons = () => {
    const iconsSection = document.getElementById("icons-buttons");
    if (iconsSection) {
      iconsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: info ? info.country?.code?.toLocaleUpperCase() : "KES",
        value: "1",
      },
    },
  });

  useEffect(() => {
    //refecth every 60 seconds
    const interval = setInterval(() => {
      refetchCurrencyRates();
    }, 1000 * 60 * 60);

    return () => clearInterval(interval);
  }, [refetchCurrencyRates]);

  let currencyRate = 0;

  if (currencyRates && currencyRates.currencyRate) {
    currencyRate = toOneDecimalPlaceWithoutRounding(
      currencyRates.currencyRate.data.value
    );
    // setExchangeRate(currencyRate);
  }

  return (
    <VContainer id="top">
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
              {currencyRates && currencyRates.currencyRate
                ? `${formattedNumber(currencyRates.currencyRate.data.value)} `
                : "129.34"}
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "normal",
              }}
            >
              <span style={{ color: "#D6FC3E" }}>
                {info ? info.country?.code!.toLocaleUpperCase() : countryCode}/
              </span>{" "}
              <br />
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
      <BackgroundImage /> {/* Background image component */}
    </VContainer>
  );
};

export default ViewSection;
