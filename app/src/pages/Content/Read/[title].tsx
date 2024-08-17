import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";
import { Box, Typography, styled } from "@mui/material";
import React from "react";
export const CategoryTitle = styled(Typography)({
  fontSize: "23px",
  fontWeight: "500",
  color: "#D6FC3E",
  marginBottom: "20px",
  lineHeight: "30px",
});
export const ArticleCategoryDescription = styled(Typography)({
  fontSize: "12px",
  fontWeight: "400",
  color: "#393939",
  lineHeight: "20px",
});
export const SubTitle = styled(Typography)({
  fontSize: "14px",
  fontWeight: "500",
  color: "#415156",
  lineHeight: "20px",
});
function Read() {
  return (
    <>
      <DefaultLayout pageTitle="Articles">
        <Box sx={{ width: "90%", m: "auto" }}>
          <Box sx={{ width: "100%" }}>
            <br />
            <CategoryTitle>
              Podcast Guide: Navigating the World of Audio Entertainment
            </CategoryTitle>
            <ArticleCategoryDescription>
              Podcasts come in various formats, including interviews, solo
              monologues, panel discussions, and narrative storytelling.
              Experiment with different formats to find what resonates most with
              you.
            </ArticleCategoryDescription>
            <br />
            <hr />
            <br />
            <SubTitle>Introduction</SubTitle>
            <br />
            <ArticleCategoryDescription>
              Podcasts come in various formats, including interviews, solo
              monologues, panel discussions, and narrative storytelling.
              Experiment with different formats to find what resonates most with
              you.
            </ArticleCategoryDescription>
            <br />
            <Box sx={{ textAlign: "center" }}>
              <img src="/mic.svg" alt="profile" style={{ width: "100%" }} />
            </Box>
            <br />
            <SubTitle>Introduction</SubTitle>
            <br />
            <ArticleCategoryDescription>
              Podcasts come in various formats, including interviews, solo
              monologues, panel discussions, and narrative storytelling.
              Experiment with different formats to find what resonates most with
              you.
            </ArticleCategoryDescription>
            <br />
            <Box sx={{ textAlign: "center" }}>
              <img src="/mic.svg" alt="profile" style={{ width: "100%" }} />
            </Box>
          </Box>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default withAuth(Read);
