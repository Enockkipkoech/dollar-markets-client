import React, { useState, useEffect } from 'react';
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
import Modal from '@/components/modal';
import { useInView } from 'react-intersection-observer';

export default function Home() {
  const [ref, inView] = useInView({
    threshold: 0,
  });

  const [isModalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let timeoutId;
    if (inView) {
      timeoutId = setTimeout(() => {
        setModalOpen(true);
      }, 1000); 
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [inView]);

  const handleCloseModal = () => {
    setModalOpen(false);
  };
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
        <Footer ref={ref} />
      </Wrapper>
      {isModalOpen && <Modal onClose={handleCloseModal} />}
    </>
  );
}
