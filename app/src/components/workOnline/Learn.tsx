import {
  OnlineWorkWrapper,
  BestWrapper,
  OnlineWorkColumn,
  BestButton,
  OnlineWorkContainer,
} from "@/styles/OnlineWork-styles";
import { TrendingBox } from "@/styles/workOnline/trendingNews-styles";
import Image from "next/image";
import React from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Container } from "../mmcCard/CommonCard";
import { Box } from "@mui/material";

const Learn = () => {
  return (
    <OnlineWorkContainer sx={{ marginTop: "15px" }}>
      <span className="heading">Join in, Learn from the Best</span>
      <OnlineWorkWrapper>
        <Container>
          <Box
            sx={{
              minWidth: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: "8px",
            }}
          >
            <TrendingBox>
              <Box
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  fontSize: "14px",
                  color: "#FFFFFF",
                }}
              >
                Masterclasses
              </Box>
              <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
            </TrendingBox>
            <BestWrapper>
              <OnlineWorkColumn>
                <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <Image
                    src="/person.svg"
                    width={11}
                    height={11}
                    alt="person"
                  />
                  <span className="writer">img</span>
                  <span className="writer">D Oluga . SEO Expert</span>
                </Box>
                <span className="content">SEO for Creatives</span>
              </OnlineWorkColumn>
              <BestButton>Join</BestButton>
            </BestWrapper>
          </Box>
          <Box
            sx={{
              minWidth: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <TrendingBox>
              <Box
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  fontSize: "14px",
                  color: "#FFFFFF",
                }}
              >
                Bootcamps
              </Box>
              <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
            </TrendingBox>
            <BestWrapper>
              <OnlineWorkColumn>
                <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <Image
                    src="/person.svg"
                    width={11}
                    height={11}
                    alt="person"
                  />
                  <span className="writer">img</span>
                  <span className="writer">D Oluga . SEO Expert</span>
                </Box>
                <span className="content">SEO for Creatives</span>
              </OnlineWorkColumn>
              <BestButton>Join</BestButton>
            </BestWrapper>
          </Box>
        </Container>
        {/* <Box>Hekl</Box> */}
      </OnlineWorkWrapper>
    </OnlineWorkContainer>
  );
};

export default Learn;
