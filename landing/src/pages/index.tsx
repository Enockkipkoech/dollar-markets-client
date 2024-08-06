import React, { useState, useEffect } from "react";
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
import ViewSection from '@/components/view-section';
import Modal from "@/components/modal";
import { useInView } from "react-intersection-observer";
import IconsButtons from "@/components/icons-buttons";
import WestSection from "@/components/West-section";

export default function Home() {
  const [ref, inView] = useInView({
    threshold: 0,
  });

  const [isModalOpen, setModalOpen] = useState(false);
  const [hasShownModal, setHasShownModal] = useState(false);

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

  return (
    <>
      <HeadMetaData />
      <Navbar />
      <Wrapper>
        <ViewSection />
        <IconsButtons />
        <WestSection />
        {/* <HeroSection /> */}
        {/* <IconSection /> */}
        {/* <CurrenciesVsDollar /> */}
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
