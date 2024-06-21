import React from "react";
import {
  CWrapper,
  CryptoSectionCard,
  CryptoSectionContainer,
  CryptoSectionTitle,
  CryptoSectionWrapper,
  CardsWrapper,
  Grid1,
  Grid2,
  Grid3
} from "./styles";
import Image from "next/image";

const CryptoSection = () => {
  const cryptoData = [
    {
      source: "/btc.svg",
      name: "BITCOIN",
      symbol: "BTC",
      price: 67274.98,
      change: 4.8
    },
    {
      source: "/eth.svg",
      name: "ETHEREUM",
      symbol: "ETH",
      price: 1982.35,
      change: 2.1
    },
    {
      source: "/tether.svg",
      name: "TETHER",
      symbol: "USDT",
      price: 1.0,
      change: 1.5
    }
  ];

  return (
    <>
      <CryptoSectionContainer>
        <CryptoSectionWrapper>
          <CryptoSectionTitle>Crypto Section</CryptoSectionTitle>
          <CardsWrapper>
            {cryptoData.map(({ source, name, symbol, price, change }, index) => (
              <CryptoSectionCard key={index}>
                <CWrapper>
                  <Grid1>
                    <Image src={source} alt="Crypto Image" width={58} height={58} />
                  </Grid1>
                  <Grid2>
                    <Grid3>
                      <h3>{name}</h3>
                      <p>{symbol}</p>
                    </Grid3>
                    <br />
                    <Grid3>
                      <h3>{price}</h3>
                      <p>USD</p>
                    </Grid3>
                    <br />
                    <Grid3>
                      <h4>{`${change >= 0 ? '+' : ''}${change}%`}</h4>
                      <p>24h change</p>
                    </Grid3>
                  </Grid2>
                </CWrapper>
              </CryptoSectionCard>
            ))}
          </CardsWrapper>
        </CryptoSectionWrapper>
      </CryptoSectionContainer>
    </>
  );
};

export default CryptoSection;