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
    text: "Review and Choose from our elite traders with transparent trading records. You can filter them  by profit and Loss(Pnl), Return on Investment(ROI), Win rate and more",
  },
  {
    image: Params,
    title: "Set Parameters",
    text: "Select your trader, Set your desired leverage and specify your investment amount",
  },
  {
    image: Trade,
    title: "Start Copy Trading",
    text: "Once you are all set up, confirm your parameters and let the experts trade for you.",
  },
];

const CopySteps = () => {
  return (
    <CopyStepsContainer>
      <CopyStepsTitle>Copy Trade in 3 Simple Steps</CopyStepsTitle>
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
