import React from "react";
import { HeroSectionComponent } from "./hero-section/styles";
import { CardBox, CardContainer, WestContainer } from "@/styles/west-style";
import { Box } from "@mui/material";

const WestSection = () => {
  const westData = [
    {
      title: "Wallet",
      content:
        "Manage multiple currencies in one place. Access your crypto, Dollar and local currency"
    },
    {
      title: "Earn",
      content:
        "Unlock money-making opportunities. Learn from experts and access guides on how to earn Dollars."
    },
    {
      title: "Swap",
      content:
        "Experience seamless trading with our Instant Peer-to-Peer Swap feature."
    },
    {
      title: "Trade",
      content:
        "Unlock the power of professional stock trading with our copy trading feature."
    }
  ];
  return (
    <WestContainer>
        {/* map westData */}
        {westData.map((data, index) => (
            <CardContainer key={index}>
                <CardBox>{data.title[0]}</CardBox>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                        alignItems: "flex-start"
                    }}
                >
                    <span className="title">{data.title}</span>
                    <span className="content">{data.content}</span>
                </Box>
            </CardContainer>
        ))}
    
    </WestContainer>
  );
};

export default WestSection;
