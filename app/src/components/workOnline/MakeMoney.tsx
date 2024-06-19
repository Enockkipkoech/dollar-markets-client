import {
  BootcampCard,
  BootcampCategory,
  BootcampTitle,
  BootcampWrapper,
  CampCategoryText,
  CampCategoryTitle,
  MakeMoneyContainer,
  MakeMoneyContent,
  MoneyTabButton,
  MoneyTabContainer
} from "@/styles/workOnline/makeMoney-styles";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { Container } from "../mmcCard/CommonCard";
import Link from "next/link";

interface NewsItem {
  icon: string;
  time: string;
  text: string;
}
const MakeMoney = () => {
  const [activeTab, setActiveTab] = useState("Sofware Dev");

  const tabs = ["Sofware Dev", "Design", "Digital marketing"];
  const router = useRouter();
  const newsData: NewsItem[] = [
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Live Trading: Experts Beginner Meetup"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Live Trading: Experts Beginner Meetup"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Live Trading: Experts Beginner Meetup"
    }
  ];

  const data = [
    {
      title: "Sofware Dev",
      content: "Expert Guide",
      icon: "/sw.png"
    },
    {
      title: "Design",
      content: "Expert Guide",
      icon: "/sw.png"
    },
    {
      title: "Digital marketing",
      content: "Expert Guide",
      icon: "/sw.png"
    }
  ];

  const handleTabClick = (tab: React.SetStateAction<string>) => {
    setActiveTab(tab);
  };
  return (
    <MakeMoneyContainer>
      <span className="heading">Make Money</span>
      <MoneyTabContainer>
        {tabs.map((tab, index) => (
          <MoneyTabButton
            key={index}
            active={activeTab === tab}
            onClick={() => handleTabClick(tab)}
          >
            {tab}
          </MoneyTabButton>
        ))}
      </MoneyTabContainer>

      {data.map((item, index) => (
        <MakeMoneyContent key={index}>
          <Box sx={{ display: "flex", gap: "15px" }}>
            <img src={item.icon} alt="icon" />
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span className="heading">{item.title}</span>
              <span className="contentxt">{item.content}</span>
            </Box>
          </Box>
          <span className="moretext">Read More</span>
        </MakeMoneyContent>
      ))}
      <Typography
        sx={{
          width: "100%",
          alignItems: "flex-start",
          fontSize: "18px",
          fontFamily: "DM Sans",
          
        }}
      >
        {" "}
        Connect with Experts
      </Typography>
      <BootcampWrapper>
        <BootcampCard>
          <BootcampTitle>Bootcamps</BootcampTitle>
          {newsData.map((news, index) => (
            <BootcampCategory key={index}>
              <CampCategoryTitle>
                <Image src={news.icon} height={15} width={15} alt="moreIcon" />
                <Box>
                  <span>{news.time}</span>
                </Box>
              </CampCategoryTitle>
              <CampCategoryText>{news.text}</CampCategoryText>
            </BootcampCategory>
          ))}
        </BootcampCard>
      </BootcampWrapper>
      <BootcampWrapper>
        <Container>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              minWidth: "220px",
              height: "160px",
              //   mt: 3,
              //   mb: 3,
              background: "#18181C",
              border: "1px solid gray",
              padding: "21px 30px",
              borderRadius: "10px"
            }}
          >
            <Box sx={{ display: "flex", gap: "20px" }}>
              <Image src={"/x.png"} width={51} height={50} alt="" />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "5px",
                  alignItems: "flex-start"
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "600"
                  }}
                >
                  X SPACES
                </Typography>
                <Typography
                  sx={{
                    color: "#8E8E92",
                    fontSize: "12px",
                    fontWeight: "400"
                  }}
                >
                  Connect with an expert
                </Typography>
              </Box>
            </Box>
            <Button
              sx={{
                height: "42px",
                width: "100%",
                borderRadius: "5px",
                color: "#fff",
                background: "rgba(255,255,255,0.2)",
                mt: 1
              }}
            >
              <Link href={"https://twitter.com"} target="_blank">
                Join
              </Link>
            </Button>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              minWidth: "220px",
              height: "160px",
              //   mt: 3,
              //   mb: 3,
              background: "#18181C",
              border: "1px solid gray",
              padding: "21px 30px",
              borderRadius: "10px"
            }}
          >
            <Box sx={{ display: "flex", gap: "20px" }}>
              <Image src={"forum.svg"} width={51} height={50} alt="" />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "5px",
                  alignItems: "flex-start"
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "600"
                  }}
                >
                  FORUM
                </Typography>
                <Typography
                  sx={{
                    color: "#8E8E92",
                    fontSize: "12px",
                    fontWeight: "400"
                  }}
                >
                  Connect with an expert
                </Typography>
              </Box>
            </Box>
            <Button
              sx={{
                height: "42px",
                width: "100%",
                borderRadius: "5px",
                color: "#fff",
                background: "rgba(255,255,255,0.2)",
                mt: 1
              }}
            >
              <Link
                href={"https://chat.whatsapp.com/GpFDCuaVtbHLCegg9Okp2D"}
                target="_blank"
              >
                Join
              </Link>
            </Button>
          </Box>{" "}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              minWidth: "220px",
              height: "160px",
              //   mt: 3,
              //   mb: 3,
              background: "#18181C",
              border: "1px solid gray",
              padding: "21px 30px",
              borderRadius: "10px"
            }}
          >
            <Box sx={{ display: "flex", gap: "20px" }}>
              <Image src={"/zoom.svg"} width={51} height={50} alt="" />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "5px",
                  alignItems: "flex-start"
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "600"
                  }}
                >
                  ZOOM
                </Typography>
                <Typography
                  sx={{
                    color: "#8E8E92",
                    fontSize: "12px",
                    fontWeight: "400"
                  }}
                >
                  Q and A Space
                </Typography>
              </Box>
            </Box>
            <Button
              sx={{
                height: "42px",
                width: "100%",
                borderRadius: "5px",
                color: "#fff",
                background: "rgba(255,255,255,0.2)",
                mt: 3
              }}
              onClick={() => {
                router.push(
                  "https://calendly.com/d/cn6t-svk-y5y/speak-to-an-expert"
                );
              }}
            >
              Schedule
            </Button>
          </Box>
        </Container>
      </BootcampWrapper>
    </MakeMoneyContainer>
  );
};

export default MakeMoney;
