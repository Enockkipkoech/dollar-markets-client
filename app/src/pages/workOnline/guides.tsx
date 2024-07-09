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
import { useRouter } from "next/router";
import { Container } from "@/components/mmcCard/CommonCard";
import { Blogscard, BlogsImgContainer, OnlineWorkWrapper } from "@/styles/OnlineWork-styles";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
// TODO:creating interface for the data belo
interface GuideData {
  title: string;
  icon: string;
  link: string;
}


interface guideData {
  icon: string;
  author: string;
  time: string;
  text: string;
  image: string;
  link: string;
}

const Guides = () => {
  const [value, setValue] = React.useState<number | null>(2);
  const router = useRouter();
  const guidesData = [
    {
      icon: "/guides/flash.png",
      link: "https://docs.google.com/document/d/1nPU1hgTmEWaDFIeUa_ajlCNMzOXiDA8GlsbYH68xtHk/edit?usp=sharing",
      title: "Transcription"
    },
    {
      icon: "/guides/profile.svg",
      link: "https://docs.google.com/document/d/1JkLlhkpDX31xNCbh45m21JlMRSfHxibE0apzSe4radU/edit?usp=sharing",
      title: "Translation"
    },
    {
      icon: "/guides/video.svg",
      link: "https://docs.google.com/document/d/1ZVR_5SdYj55axSqt5mWQ_AXLaDE2-8ZGHtMV-AntzvI/edit?usp=sharing",
      title: "Podcast"
    },
    {
      icon: "/guides/wallet.svg",
      link: "https://docs.google.com/document/d/1t6aZ4pHl0tI70LF5T6dGAi9lGLfokdPC3GIlU2Biv8g/edit?usp=sharing",
      title: "Online Writing"
    }
  ];

  const dataGuides: guideData[] = [
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Stone River",
      time: "Online",
      text: "Successful Business Models to Make Money Online",
      link: "https://alison.com/course/successful-business-models-to-make-money-online",
      image:
        "https://cdn01.alison-static.net/courses/5014/alison_courseware_intro_5014.jpg"
    },
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Stone River",
      time: "Online",
      text: "How to Make Money Podcasting With Anchor",
      link: "https://alison.com/course/how-to-make-money-podcasting-with-anchor",
      image:
        "https://cdn01.alison-static.net/courses/4982/alison_courseware_intro_4982.jpg"
    },
    {
      icon: "https://cdn01.alison-static.net/public/html/site/img/header/alison-free-courses.svg",
      author: "Proactive Idea",
      time: "Online",
      text: "Practical Lessons on Personal Finance",
      link: "https://alison.com/course/practical-lessons-on-personal-finance",
      image:
        "https://cdn01.alison-static.net/courses/4171/alison_courseware_intro_4171.jpg"
    }
  ];

  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper>
          <span className="header">Explore Guides</span>
          <GuidesContentContainer>
            {/* mapping guides data */}
            {guidesData.map((guide: GuideData, index: number) => (
              <GuidesCard
                key={index}
                onClick={() => {
                  window.open(guide.link, "_blank", "noopener,noreferrer");
                }}
              >
                <GuideImageContainer>
                  <img src={guide.icon} alt={guide.title} />
                </GuideImageContainer>
                <span className="title">{guide.title}</span>
              </GuidesCard>
            ))}
          </GuidesContentContainer>
          <Box
          sx={{
            width: "100%",
            color: "#FFFFFF",
            fontSize: "18px",
            fontWeight: "400",
            textAlign: "flex-start"
          }}
        >
          Most Viewed
        </Box>

        <OnlineWorkWrapper>
          <Container>
            {dataGuides.slice(0,2).map((guides, index) => (
              <Blogscard
                key={index}
                onClick={() => {
                  window.open(guides.link, "_blank", "noopener,noreferrer");
                }}
              >
                <BlogsImgContainer bgImage={guides.image} />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    padding: "12px 0 0 0"
                  }}
                >
                  <CategoryTitle>
                    <Image
                      src={guides.icon}
                      height={15}
                      width={15}
                      alt="moreIcon"
                      style={{ borderRadius: "50%" }}
                    />
                    <Box>
                      <span className="title">
                        {guides.text.slice(0, 10) +
                          (guides.text.length > 10 ? "..." : "")}
                        &#8226;
                        {guides.time}
                      </span>
                    </Box>
                  </CategoryTitle>
                  <span className="text">
                    {guides.text.slice(0, 40) +
                      (guides.text.length > 40 ? "..." : "")}
                  </span>
                  <NewsSocials sx={{ marginTop: "5px" }}>
                    <SocialMediaFeed
                      initialLikeCount={1}
                      initialShareCount={2}
                      iconSize={12}
                      fontSize={10}
                      fontFamily="Arial"
                    />
                  </NewsSocials>
                </Box>
              </Blogscard>
            ))}
          </Container>
        </OnlineWorkWrapper>

          {/* <GuideCardContainer>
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
                  <Box
                    className="text"
                    onClick={() => {
                      router.push("/workOnline/singleGuide");
                    }}
                  >
                    View Profile
                  </Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </Box>
            </GuidesColumn>
          </GuideCardContainer> */}
          {dataGuides.map((data, index) => (
            <GuidesSingleCard key={index}>
              <CardImg>
                <Image
                  src={data.image}
                  alt="Transcription"
                  width={330}
                  height={130}
                />
              </CardImg>
              <span className="title">Online Writing</span>
              <span className="content">{data.text}</span>
              <GuidesFlex sx={{ marginTop: "15px" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <Rating
                    name="simple-controlled"
                    value={value}
                    size="small"
                    onChange={(event, newValue) => {
                      setValue(newValue);
                    }}
                  />
                  <Typography
                    component="legend"
                    color={"#52565C"}
                    sx={{ fontSize: "10px" }}
                  >
                    (16)
                  </Typography>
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
          ))}

          {/* <GuidesSingleCard>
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
                <Typography component="legend" color={"#52565C"}>
                  (16)
                </Typography>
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
          </GuidesSingleCard> */}
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Guides;
