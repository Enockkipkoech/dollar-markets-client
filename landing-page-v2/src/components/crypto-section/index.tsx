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
    return (
        <>
            <CryptoSectionContainer>
                <CryptoSectionWrapper>
                    <CryptoSectionTitle>Crypto Section</CryptoSectionTitle>
                    <CardsWrapper>
                        {Array(3).fill(null).map((_, index) => (
                            <CryptoSectionCard key={index}>
                                <CWrapper>
                                    <Grid1>
                                        <Image src="/btc.svg" alt="Crypto Image" width={58} height={58}/>
                                    </Grid1>
                                    <Grid2>
                                        <Grid3>
                                            <h3>BITCOIN</h3>
                                            <p>BTC</p>
                                        </Grid3>
                                        <br />
                                        <Grid3>
                                            <h3>67,274.98</h3>
                                            <p>USD</p>
                                        </Grid3>
                                        <br />

                                        <Grid3>
                                            <h4>+4.80%</h4>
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
}

export default CryptoSection;
