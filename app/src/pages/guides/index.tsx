import DefaultLayout from "@/components/layouts";
import {
  CardImg,
  GuideCardContainer,
  GuideContainer,
  GuideImageContainer,
  GuidesButton,
  GuidesCard,
  GuidesColumn,
  GuidesContentContainer,
  GuidesFlex,
  GuidesSingleCard,
  GuideWrapper
} from "@/styles/guides/guides-styles";
import { Box, Rating, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
// TODO:creating interface for the data belo
interface GuideData {
  title: string;
  icon: string;
}
const Guides = () => {
  const [value, setValue] = React.useState<number | null>(2);
  const guidesData = [
    { icon: "/guides/flash.png", title: "Transcription" },
    { icon: "/guides/profile.svg", title: "Translation" },
    { icon: "/guides/video.svg", title: "Podcast" },
    { icon: "/guides/wallet.svg", title: "Online Writing" }
  ];
  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper>
          <span className="header">Explore Guides</span>
          <GuidesContentContainer>
            {/* mapping guides data */}
            {guidesData.map((guide: GuideData, index: number) => (
              <GuidesCard key={index}>
                <GuideImageContainer>
                  <img src={guide.icon} alt={guide.title} />
                </GuideImageContainer>
                <span className="title">{guide.title}</span>
              </GuidesCard>
            ))}
          </GuidesContentContainer>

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

          <GuidesSingleCard>
            <CardImg>
              <Image
                src="/guides/imgcard.png"
                alt="Transcription"
                width={330}
                height={130}
              />
            </CardImg>
            <span className="title">Online Writing</span>
            <span className="content">
              Learn from experts how to undertake research and create compelling
              content online and get paid
            </span>
            <GuidesFlex sx={{ marginTop: "15px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Rating
                  name="simple-controlled"
                  value={value}
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                />
                <Typography component="legend" color={"#52565C"}>(16)</Typography>
              </Box>

              <GuidesButton>
                <Box className="text">View Guide</Box>
                <Image
                  src="/guides/Arrowupright.svg"
                  alt="buttton txt"
                  width={14}
                  height={14}
                />
              </GuidesButton>
            </GuidesFlex>
          </GuidesSingleCard>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Guides;
