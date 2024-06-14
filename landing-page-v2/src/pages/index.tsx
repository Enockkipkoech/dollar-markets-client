import React from "react";
import { Wrapper } from "@/styles/common-styles";
import Navbar from "@/components/navbar";
import HeadMetaData from "@/components/headMetaData";
import HeroSection from "@/components/hero-section";
import CurrenciesVsDollar from "@/components/currencies-vs-dollar-table";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <HeadMetaData />
      <Wrapper>
        <Navbar />
        <HeroSection />
        <CurrenciesVsDollar /> 
        <Footer /> 
      </Wrapper>
    </>
  );
}
