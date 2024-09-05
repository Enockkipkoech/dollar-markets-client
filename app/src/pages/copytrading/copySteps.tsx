import React from "react";
import {
  CopyCardSubtitle,
  CopyCardText,
  CopyStepsCard,
  CopyStepsContainer,
  CopyStepsTitle,
} from "@/styles/headerContent-styles";
import { Box } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import Trader from "../../../public/Copy/Trader.svg";
import Params from "../../../public/Copy/Parameters.svg";
import Trade from "../../../public/Copy/Trade.svg";

type CopyStep = {
  image: StaticImageData;
  title: string;
  text: string;
};

const CopyStepsData: CopyStep[] = [
  {
    image: Trader,
    title: "Select Pro Trader",
    text: "Head over to the Copy Trading section and register as a trader",
  },
  {
    image: Params,
    title: "Set Parameters",
    text: "Customize your trading strategy",
  },
  {
    image: Trade,
    title: "Start Copy Trading",
    text: "Let the experts trade for you",
  },
];

const CopySteps = () => {
  return (
    <CopyStepsContainer>
      <CopyStepsTitle>Start Trading in 3 Simple Steps</CopyStepsTitle>
      <Box
        sx={{
          marginBottom: "2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {CopyStepsData.map((step, index) => (
          <CopyStepsCard key={index}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "73px",
                minWidth: "73px",
                borderRadius: "10px",
                background: "#2121267D",
              }}
            >
              <Image src={step.image} height={28} width={25} alt={step.title} />
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <CopyCardSubtitle>{step.title}</CopyCardSubtitle>
              <CopyCardText>{step.text}</CopyCardText>
            </Box>
          </CopyStepsCard>
        ))}
      </Box>
    </CopyStepsContainer>
  );
};

export default CopySteps;
