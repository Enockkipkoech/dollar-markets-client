import {
  OnlineWorkContainer,
  OnlineWorkWrapper,
  WorkGuidesCard,
  WorkImgContainer
} from "@/styles/OnlineWork-styles";
import React from "react";
import { Container } from "../mmcCard/CommonCard";
import { Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";

const OnlineWork = () => {
  const router = useRouter()
  const guidesdata = [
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
  const guides = [
    {
      img: "/guides.png",
      title: "ECL Mentors",
      text: "Making it in Tech",
      date: "Jun 21 · 8:30 PM EAT"
    },
    {
      img: "/guides.png",
      title: "ECL Mentors",
      text: "Making it in Tech",
      date: "Jun 21 · 8:30 PM EAT"
    }
    // Add more slides as needed
  ];
  return (
    <OnlineWorkContainer>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <span className="heading">Make Money Guides</span>
        <span
          className="seemore"
          style={{ minWidth: "60px", cursor: "pointer" }}
          onClick={() => router.push("/workOnline/guides")}

        >
          See more{" "}
        </span>
      </Box>

      <OnlineWorkWrapper>
        <Container>
          {guidesdata.map((guides, index) => (
            <WorkGuidesCard key={index}>
              <WorkImgContainer bgImage={guides.image} />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "12px 0 4px 8px"
                }}
              >
                <span className="title">{guides.author}</span>
                <span className="text">
                  {guides.text.slice(0, 35) +
                    (guides.text.length > 35 ? "..." : "")}
                </span>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "4px",
                    width: "100%"
                  }}
                >
                  <Image src="/date.png" width={8} height={8} alt="date" />
                  <span className="time">{guides.time}</span>
                </Box>
              </Box>
            </WorkGuidesCard>
          ))}

          {/* <WorkGuidesCard>
            <WorkImgContainer bgImage="guides.png/" />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "12px 0 0 0"
              }}
            >
              <span className="title">ECL Mentors</span>
              <span className="text">Making it in Tech</span>
              <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Image src="/date.png" width={8} height={8} alt="date" />
                <span className="time">Jun 21 · 8:30 PM EAT</span>
              </Box>
            </Box>
          </WorkGuidesCard> */}
        </Container>
        {/* <Box>slider</Box> */}
      </OnlineWorkWrapper>
    </OnlineWorkContainer>
  );
};

export default OnlineWork;
