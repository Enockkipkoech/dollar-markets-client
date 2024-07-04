import {
  OnlineWorkWrapper,
  BestWrapper,
  OnlineWorkColumn,
  BestButton,
  OnlineWorkContainer
} from "@/styles/OnlineWork-styles";
import { TrendingBox } from "@/styles/workOnline/trendingNews-styles";
import Image from "next/image";
import React from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Container } from "../mmcCard/CommonCard";
import { Box } from "@mui/material";
import { useRouter } from "next/router";

const Learn = () => {
  const router = useRouter();

  const masterclassData = [
    {
      icon: "https://cdn01.alison-static.net/public/html/site/img/header/alison-free-courses.svg",
      author: "Daksh Mrkute",
      time: "online",
      text: "A Cryptocurrency Masterclass",
      link: "https://alison.com/course/a-cryptocurrency-masterclass",
      image:
        "https://cdn01.alison-static.net/courses/3572/alison_courseware_intro_3572.jpg"
    },
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Crafty E-learning",
      time: "online",
      text: "WordPress Masterclass",
      link: "https://alison.com/course/wordpress-masterclass-create-your-website-for-free-with-no-coding-skills#l-main-pub",
      image:
        "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg"
    },
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Stone River",
      time: "online",
      text: "How to Make Money Online Reselling Free Items",
      link: "https://alison.com/course/how-to-make-money-online-reselling-free-items",
      image:
        "https://cdn01.alison-static.net/courses/4981/alison_courseware_intro_4981.jpg"
    }
  ];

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

  const eventData = [
    {
      link: "https://www.appacademy.io/course/app-academy-open",
      icon: "https://cdn.prod.website-files.com/5dcc7f8c449e597ed83356b8/6269b3a19f67fd137a262d0a_A%20Logo%20Main%20-%20Red.svg",
      author: "APPACADEMY",
      time: "",
      text: "Learn to code online for free",
      image: "https://cdn.prod.website-files.com/5dcc7f8c449e597ed83356b8/5f4ed5bcc556c5514a4eaa37_Artboardopen-p-1080.webp"
    },
    {
      link: "https://www.outreachy.org/apply/",
      icon: "https://www.outreachy.org/static/css/img/logo-no-background.86e64a85437c.svg",
      author: "OUTREACHY",
      time: "",
      text: "Outreachy is a paid, remote internship program",
      image: "https://www.outreachy.org/static/img/183-cc-by-2_0-WOCinTech-Chat.f61f78756140.jpg"
    },
    {
      link: "https://www.freecodecamp.org/",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/FreeCodeCamp_logo.png/800px-FreeCodeCamp_logo.png?20191220141126",
      author: "Freecode Camp",
      time: "",
      text: "Learn to code — for free. Build projects.",
      image: "https://www.freecodecamp.org/static/wide-image-3cb329e8b3cae865be76746fbd069cd2.png"
    },
    
  
  ]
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
              gap: "8px"
            }}
          >
            <TrendingBox
              sx={{
                width: "100%",
                display: "flex"
              }}
            >
              <Box
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  fontSize: "14px",
                  color: "#FFFFFF"
                }}
              >
                Masterclasses
              </Box>
              <span
                className="seemore"
                onClick={() => router.push("/workOnline/masterclasses")}
              >
                see more
              </span>
              {/* <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} /> */}
            </TrendingBox>
            {masterclassData.map((learn, index) => (
              <BestWrapper key={index}>
                <OnlineWorkColumn>
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <Image
                      src={learn.icon}
                      width={11}
                      height={11}
                      alt="person"
                    />
                    <span className="writer">{learn.author}</span>
                  </Box>
                  <span className="content">{learn.text}</span>
                </OnlineWorkColumn>
                <BestButton
                  onClick={() => {
                    window.open(learn.link, "_blank", "noopener,noreferrer");
                  }}
                >
                  Join
                </BestButton>
              </BestWrapper>
            ))}
          </Box>
          <Box
            sx={{
              minWidth: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
          >
            <TrendingBox sx={{ width: "100%" }}>
              <Box
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  fontSize: "14px",
                  color: "#FFFFFF"
                }}
              >
                Events
              </Box>
              <span className="seemore" onClick={() => router.push("/workOnline/Events")}>see more</span>
              {/* <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} /> */}
            </TrendingBox>
            {eventData.map((guide, index) => (
              <BestWrapper>
                <OnlineWorkColumn>
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <Image
                      src={guide.icon}
                      width={11}
                      height={11}
                      alt="person"
                    />
                    <span className="writer">{guide.author}</span>
                  </Box>
                  <span className="content">{guide.text}</span>
                </OnlineWorkColumn>
                <BestButton
                  onClick={() => {
                    window.open(guide.link, "_blank", "noopener,noreferrer");
                  }}
                >
                  Join
                </BestButton>
              </BestWrapper>
            ))}
          </Box>
        </Container>
        {/* <Box>Hekl</Box> */}
      </OnlineWorkWrapper>
    </OnlineWorkContainer>
  );
};

export default Learn;
