import React from "react";
import { Wrapper } from "@/styles/common-styles";
import IconSection from "@/components/icon-section";
import CopySection from "@/components/copy-section";
import Navbar from "@/components/navbar";
import HeadMetaData from "@/components/headMetaData";
import HeroSection from "@/components/hero-section";
import CurrenciesVsDollar from "@/components/currencies-vs-dollar-table";

export default function Home() {
  return (
    <>
      <HeadMetaData />
      <Wrapper>
        <Navbar />
        <HeroSection />
        <CurrenciesVsDollar />
        {/* <IconSection /> */}
        <CopySection />
      </Wrapper>
    </>
  );
}
