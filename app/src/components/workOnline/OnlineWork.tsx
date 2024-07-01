import {
  OnlineWorkContainer,
  OnlineWorkWrapper,
  WorkGuidesCard,
  WorkImgContainer,
} from "@/styles/OnlineWork-styles";
import React from "react";
import { Container } from "../mmcCard/CommonCard";
import { Box } from "@mui/material";
import Image from "next/image";

const OnlineWork = () => {
  const guides = [
    {
      img: "/guides.png",
      title: "ECL Mentors",
      text: "Making it in Tech",
      date: "Jun 21 · 8:30 PM EAT",
    },
    {
      img: "/guides.png",
      title: "ECL Mentors",
      text: "Making it in Tech",
      date: "Jun 21 · 8:30 PM EAT",
    },
    // Add more slides as needed
  ];
  return (
    <OnlineWorkContainer>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span className="heading">Make Money Guides</span>
        <span
          className="seemore"
          style={{ minWidth: "60px", cursor: "pointer" }}
        >
          See more{" "}
        </span>
      </Box>

      <OnlineWorkWrapper>
        <Container>
          <WorkGuidesCard>
            <WorkImgContainer bgImage="guides.png/" />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "12px 0 0 0",
              }}
            >
              <span className="title">ECL Mentors</span>
              <span className="text">Making it in Tech</span>
              <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Image src="/date.png" width={8} height={8} alt="date" />
                <span className="time">Jun 21 · 8:30 PM EAT</span>
              </Box>
            </Box>
          </WorkGuidesCard>
          <WorkGuidesCard>
            <WorkImgContainer bgImage="guides.png/" />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "12px 0 0 0",
              }}
            >
              <span className="title">ECL Mentors</span>
              <span className="text">Making it in Tech</span>
              <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Image src="/date.png" width={8} height={8} alt="date" />
                <span className="time">Jun 21 · 8:30 PM EAT</span>
              </Box>
            </Box>
          </WorkGuidesCard>
        </Container>
        {/* <Box>slider</Box> */}
      </OnlineWorkWrapper>
    </OnlineWorkContainer>
  );
};

export default OnlineWork;
