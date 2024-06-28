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
import TestimonySection from "@/components/testimony-section";
import MakeSection from "@/components/make-section";
import InstallSection from "@/components/install-section";

export default function Home() {
  return (
    <>
      <HeadMetaData />
      <Navbar />
      <Wrapper>
        <HeroSection />
        <IconSection />
        <CurrenciesVsDollar />
        <MakeSection />
        <IndustrySection />
        <CopySection />
        <TestimonySection />
        <InstallSection />
        <br/>
        <Footer />
      </Wrapper>
    </>
  );
}
