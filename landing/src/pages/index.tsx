import React, { useState, useEffect } from "react";
import { Wrapper } from "@/styles/common-styles";
import CopySection from "@/components/copy-section";
import Navbar from "@/components/navbar";
import HeadMetaData from "@/components/headMetaData";
import HeroSection from "@/components/hero-section";
import CurrenciesVsDollar from "@/components/currencies-vs-dollar-table";
import Footer from "@/components/footer";
import ViewSection from "@/components/view-section";
import Modal from "@/components/modal";
import { useInView } from "react-intersection-observer";
import IconsButtons from "@/components/icons-buttons";
import WestSection from "@/components/West-section";
import { CountryInfo, getCountryCountryCode } from "@/utils/ip-info";
import { useRouter } from "next/router";
import CardsSection from "@/components/cards-section";
import PhoneSection from "@/components/phone-section";

export default function Home() {
  const [ref, inView] = useInView({
    threshold: 0,
  });

  const router = useRouter();

  const [isModalOpen, setModalOpen] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

  useEffect(() => {
    const hasReloaded = sessionStorage.getItem("hasReloaded") === "true";

    if (!hasReloaded) {
      sessionStorage.setItem("hasReloaded", "true");
    }

    let timeoutId;
    if (inView && !hasShownModal && hasReloaded) {
      timeoutId = setTimeout(() => {
        setModalOpen(true);
        setHasShownModal(true);
      }, 800);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [inView, hasShownModal]);

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    getCountryCountryCode()
      .then((data) => {
        // console.log("User IP: -> ", data);
        setCountryInfo(data);
      })
      .catch((error) => {
        console.error("Error getting user IP info: ", error);
      });
  }, [router]);

  return (
    <>
      <HeadMetaData />
      <Navbar />
      <Wrapper>
        <ViewSection info={countrInfo} />
        {/* <IconsButtons /> */}
        <PhoneSection />
        {/* <CardsSection /> */}
        {/* <WestSection />  */}
        {/* <HeroSection /> */}
        {/* <IconSection /> */}
        {/* <CurrenciesVsDollar />
        <CopySection />
        {/* <MakeSection />
        <IndustrySection />
        <TestimonySection /> */}
        <Footer ref={ref} />
      </Wrapper>
      {/* {isModalOpen && <Modal onClose={handleCloseModal} />} */}
    </>
  );
}
