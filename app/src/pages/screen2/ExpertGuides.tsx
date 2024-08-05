import React from "react";
import { Box, styled } from "@mui/material";
import { FlexRowItems } from "@/styles/account-styles";
import StarIcon from "@mui/icons-material/Star";
import { resourcesData } from "../workOnline/guides";
import { Container } from "@/components/mmcCard/CommonCard";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import {
  Blogscard,
  BlogsImgContainer,
  OnlineWorkWrapper,
} from "@/styles/OnlineWork-styles";
import Link from "next/link";

const ContainerBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "30px",
  width: "100%",

  h1: {
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontWeight: 700,
    color: "#FFFFFF",
    mb: "20px",
  },

  span: {
    cursor: "pointer",
    fontFamily: "DM Sans",
    fontSize: "14px",
    fontWeight: 500,
    color: "#BBC2E1",
  },
}));

const CardBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  background: "#18181C",
  borderRadius: "16px",
  width: "240px",
  padding: "15px",
  gap: "15px",

  img: {
    display: "flex",
    width: "100%",
    height: "136px",
    background: "#2B2B31",
    borderRadius: "8px",
  },
  ".tag": {
    display: "flex",
    padding: "10px 20px",
    width: "fit-content",
    background: "#2B2B31",
    boxShadow: "0px 2px 22px 0px #11182714",
    borderRadius: "8px",
    fontFamily: "DM Sans",
    fontWeight: "700",
    fontSize: "10px",
    color: "#D6FC3E",
  },
  h1: {
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontWeight: "700",
    color: "#FFFFFF",
  },

  ".currency": {
    fontFamily: "Inter",
    fontSize: "16px",
    fontWeight: "700",
    color: "#4075FF",
  },
  ".rating": {
    fontFamily: "Inter",
    fontSize: "16px",
    fontWeight: "700",
    color: "#97A9BD",
  },
  span: {
    display: "flex",
    alignItems: "center",
    svg: {
      color: "#FDC83D",
      width: "18px",
      mr: "8px",
    },
  },
}));

// const cardData = [
//   {
//     imgSrc: "/expert1.png",
//     tag: "UI/UX Design",
//     title: "Learn UI/UX Design From Industry Experts",
//     currency: "11.00",
//     rating: "4.9(182)",
//   },
//   {
//     imgSrc: "/expert1.png",
//     tag: "Digital Marketing",
//     title: "A step-by-step guide to Digital Marketing",
//     currency: "$96.00",
//     rating: "4.9(190)",
//   },
// ];

const ExpertGuides = () => {
  return (
    <ContainerBox>
      <FlexRowItems sx={{ width: "100%", justifyContent: "space-between" }}>
        <h1>Expert Guides</h1>
        <Link href="/workOnline" style={{ textDecoration: 'none' }}>
          <span>See more</span>
        </Link>
      </FlexRowItems>
      {/* <FlexRowItems
        sx={{
          overflowX: "auto",
          gap: "20px",
        }}
      >
        {cardData.map((item, index) => (
          <CardBox key={index}>
            <img src="/expert1.png" alt="expert1" />
            <Box className="tag">{item.tag}</Box>
            <h1>{item.title}</h1>
            <FlexRowItems
              sx={{
                width: "100%",
                justifyContent: "space-between",
              }}
            >
              <span className="currency">${item.currency}</span>
              <span>
                <StarIcon />
                {item.rating}
              </span>
            </FlexRowItems>
          </CardBox>
        ))}
      </FlexRowItems> */}
      <br />
      <OnlineWorkWrapper>
        <Container>
          {resourcesData.map((guides, index) => (
            <Blogscard
              key={index}
              onClick={() => {
                window.open(guides.url, "_blank", "noopener,noreferrer");
              }}
            >
              <BlogsImgContainer bgImage={guides.photo} />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  padding: "12px 0 0 0",
                }}
              >
                <CategoryTitle>
                  <Box>
                    <span className="rtitle">{guides.title}</span>
                  </Box>
                </CategoryTitle>
                <span className="desc">
                  {guides.description.slice(0, 40) +
                    (guides.description.length > 40 ? "..." : "")}
                </span>
              </Box>
            </Blogscard>
          ))}
        </Container>
      </OnlineWorkWrapper>
    </ContainerBox>
  );
};

export default ExpertGuides;
