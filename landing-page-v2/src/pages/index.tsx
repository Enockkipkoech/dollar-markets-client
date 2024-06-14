import React from "react";
import { Wrapper } from "@/styles/common-styles";
import IconSection from "@/components/icon-section";
import CopySection from "@/components/copy-section";
import Navbar from "@/components/navbar";
import HeadMetaData from "@/components/headMetaData";
import HeroSection from "@/components/hero-section";
import CurrenciesVsDollar from "@/components/currencies-vs-dollar-table";
import Footer from "@/components/footer";
import IndustrySection from "@/components/industry-section";
import CryptoSection from "@/components/crypto-section";
import CollabSection from "@/components/collab-section";

export default function Home() {
  return (
    <>
      <HeadMetaData />
      <Wrapper>
        <Navbar />
        <HeroSection />
        <IconSection />
        <CopySection />
        <CurrenciesVsDollar />
        <IndustrySection />
        <CurrenciesVsDollar />
        <CryptoSection />
        <CollabSection />
        <Footer />
      </Wrapper>
    </>
  );
}
