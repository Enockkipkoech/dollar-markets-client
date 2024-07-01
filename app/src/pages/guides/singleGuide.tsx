import DefaultLayout from "@/components/layouts";
import {
  GuideCardContainer,
  GuidesColumn,
  GuidesFlex,
  GuidesButton,
  GuideContainer,
  GuideWrapper,
  CardImg,
  GuidesSingleCard
} from "@/styles/guides/guides-styles";
import { Box, Rating, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const SingleGuide = () => {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper>
          <GuideCardContainer>
            <Image
              src="/guides/person.png"
              alt="Transcription"
              width={120}
              height={130}
            />
            <GuidesColumn>
              <GuidesFlex>
                <span className="mark">Mak M</span>
                <BookmarkBorderIcon
                  sx={{ color: "#FFFFFF", cursor: "pointer" }}
                />
              </GuidesFlex>
              <span className="seo">SE0 Basics</span>
              <GuidesFlex>
                <span className="connie">Robertson Connie</span>
                <span className="time">1.5 hours</span>
              </GuidesFlex>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end"
                }}
              >
                <GuidesButton>
                  <Box className="text">View Profile</Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </Box>
            </GuidesColumn>
          </GuideCardContainer>

          <GuidesSingleCard sx={{ height: "auto" }}>
            <CardImg>
              <Image
                src="/guides/imgcard.png"
                alt="Transcription"
                width={330}
                height={130}
              />
            </CardImg>
            <span className="title">Master SEO in 40 Min</span>
            <span className="content">
              Learn from experts how to undertake research and create compelling
              content online and get paid
              <br />
              Learn from experts how to undertake research and create compelling
              content online and get paid
              <br />
              Learn from experts how to undertake research and create compelling
              content online and get paid
            </span>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px",marginTop: "15px" }}>
                <Rating
                  name="simple-controlled"
                  value={value}
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                />
                <Typography component="legend" color={"#52565C"}>
                  (16)
                </Typography>
              </Box>
            <GuidesButton sx={{ marginTop: "15px", width: "100%" }}>
              <span className="text">Talk to an Expert</span>
            </GuidesButton>
          </GuidesSingleCard>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default SingleGuide;
