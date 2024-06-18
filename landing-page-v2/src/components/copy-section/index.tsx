/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  CopyContent,
  CopySectionContainer,
  CopySectionWrapper,
  CopyTitle,
  CopyNumber,
  CopyLabel,
  CopyWrapper,
  CopyImage,
  CopyBtn,
} from "./styles";
import { useRouter } from "next/router";

const CopySection = () => {
  const router = useRouter();
  const items = [
    { number: "340+", label: "Experts" },
    { number: "250+", label: "Followers" },
    { number: "$263,550+", label: "Realized PNL" },
  ];

  return (
    <>
      <CopySectionContainer>
        <CopySectionWrapper>
          <CopyTitle>
            Copy The<h2>Experts</h2>
          </CopyTitle>
          <CopyWrapper>
            {items.map((item, index) => (
              <CopyContent key={index}>
                <CopyNumber>{item.number}</CopyNumber>
                <CopyLabel>{item.label}</CopyLabel>
              </CopyContent>
            ))}
          </CopyWrapper>
        </CopySectionWrapper>
        <CopyImage>
          <img src="/PBG.svg" alt="Copy Image" />
        </CopyImage>
        <CopyBtn
          onClick={() =>
            router.push("https://app.dollarapp.me/copytrading/proTraders")
          }
        >
          Start Copy Trading
        </CopyBtn>
      </CopySectionContainer>
    </>
  );
};

export default CopySection;
