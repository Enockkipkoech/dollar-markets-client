import {
  OnlineWorkContainer,
  OnlineWorkWrapper,
  WorkGuidesCard,
  WorkImgContainer,
} from "@/styles/OnlineWork-styles";
import React, { useEffect, useState } from "react";
import { Container } from "../mmcCard/CommonCard";
import { Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { LinkAnchor } from "@/styles/common-styles";

const OnlineWork = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const router = useRouter();
  const guidesdata = [
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Stone River",
      time: "Online",
      text: "Successful Business Models to Make Money Online",
      link: "https://alison.com/course/successful-business-models-to-make-money-online",
      image:
        "https://cdn01.alison-static.net/courses/5014/alison_courseware_intro_5014.jpg",
    },
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Stone River",
      time: "Online",
      text: "How to Make Money Podcasting With Anchor",
      link: "https://alison.com/course/how-to-make-money-podcasting-with-anchor",
      image:
        "https://cdn01.alison-static.net/courses/4982/alison_courseware_intro_4982.jpg",
    },
    {
      icon: "https://cdn01.alison-static.net/public/html/site/img/header/alison-free-courses.svg",
      author: "Proactive Idea",
      time: "Online",
      text: "Practical Lessons on Personal Finance",
      link: "https://alison.com/course/practical-lessons-on-personal-finance",
      image:
        "https://cdn01.alison-static.net/courses/4171/alison_courseware_intro_4171.jpg",
    },
  ];
  const nextSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === guidesdata.length - 1 ? 0 : prevSlide + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === 0 ? guidesdata.length - 1 : prevSlide - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <OnlineWorkContainer>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <LinkAnchor id="make-money-guides" />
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
                  padding: "12px 0 4px 8px",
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
                    width: "100%",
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
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 10px 15px 10px",
            width: "100%",
          }}
        >
          <Box sx={{ display: "flex", gap: "10px" }}>
            <Box
              sx={{
                borderRadius: "50%",
                padding: "1px 4px",
                background: "grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                width: 32,
                height: 32,
              }}
              onClick={prevSlide}
            >
              <ChevronLeftIcon sx={{ height: "20px", width: "20px" }} />
            </Box>
            <Box
              sx={{
                borderRadius: "50%",
                padding: "1px 4px",
                background: "grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                width: 32,
                height: 32,
              }}
              onClick={nextSlide}
            >
              <ChevronRightIcon sx={{ height: "20px", width: "20px" }} />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
            }}
          >
            {guidesdata.map((_, index) => (
              <Box
                key={index}
                sx={{
                  borderRadius: index === currentSlide ? "15px" : "50%",
                  background: "grey",
                  height: "7px",
                  width: index === currentSlide ? "30px" : "7px",
                  transition: "width 0.6s",
                }}
              ></Box>
            ))}
          </Box>
        </Box>
        {/* <Box>slider</Box> */}
      </OnlineWorkWrapper>
    </OnlineWorkContainer>
  );
};

export default OnlineWork;
