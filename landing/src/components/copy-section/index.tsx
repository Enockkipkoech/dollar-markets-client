/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from "react";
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
  OverLayer,
  CopyTitle2,
  Copydot,
  MovingBackground,
} from "./styles";

const CopySection = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  useEffect(() => {
    const interval1 = setInterval(() => {
      setCount1((prevCount) => {
        if (prevCount >= 15) return 15;
        if (prevCount < 200) return prevCount + 10;
        if (prevCount < 300) return prevCount + 5;
        return prevCount + 1;
      });
    }, 10);

    const interval2 = setInterval(() => {
      setCount2((prevCount) => (prevCount >= 1300 ? 1300 : prevCount + 100));
    }, 20);

    const interval3 = setInterval(() => {
      setCount3((prevCount) => (prevCount >= 20000000 ? 20000000 : prevCount + 500000));
    }, 5);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, []);

  return (
    <CopySectionContainer>
      <MovingBackground />
      <OverLayer />
      <CopyImage>
        <img src="/PBG.svg" alt="Copy Image" />
      </CopyImage>
      <CopySectionWrapper>
        <CopyTitle2>
          <CopyTitle>
            Trade With<h2>Experts</h2>
          </CopyTitle>
          <Copydot>Trade Smarter, Not Harder</Copydot>
        </CopyTitle2>
        <CopyWrapper>
          {[
            { number: `${count1}+`, label: "Experts" },
            { number: `${count2}+`, label: "Followers" },
            { number: count3 >= 20000000 ? "$20M+" : `$${count3}+`, label: "Monthly trading volume" },
          ].map((item, index) => (
            <CopyContent key={index}>
              <CopyNumber>{item.number}</CopyNumber>
              <CopyLabel>{item.label}</CopyLabel>
            </CopyContent>
          ))}
        </CopyWrapper>
      </CopySectionWrapper>

      <CopyBtn href="https://app.dollarapp.me/copytrading/proTraders/?action=login">
        Start Copy Trading
      </CopyBtn>
    </CopySectionContainer>
  );
};

export default CopySection;
