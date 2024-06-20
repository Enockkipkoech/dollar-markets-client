import {
  BootcampCard,
  BootcampCategory,
  BootcampTitle,
  BootcampWrapper,
  CampCategoryText,
  CampCategoryTitle,
  ImgContainer,
  MakeMoneyContainer,
  MakeMoneyContent,
  MentorshipCard,
  MentorshipContent,
  MoneyTabButton,
  MoneyTabContainer
} from "@/styles/workOnline/makeMoney-styles";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { Container } from "../mmcCard/CommonCard";
import Link from "next/link";
import {
  TrendingBox,
  TrendingTitle
} from "@/styles/workOnline/trendingNews-styles";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import TrendingNews from "./trendingNews";

interface NewsItem {
  icon: string;
  time: string;
  text: string;
}
const MakeMoney = () => {
  const [activeTab, setActiveTab] = useState("Software Dev");

  const tabs = ["Software Dev", "Design", "Digital Marketing"];
  const router = useRouter();

  const softwareDevData = [
    {
      title: "Software Dev",
      content: "Expert Guide",
      icon: "/sw.png",
      link: "https://github.com/"
    },
    {
      title: "Bootcamp",
      content: "Comprehensive Training",
      icon: "/sw.png",
      link: "/software-dev-expert-guide"
    }
  ];

  const designData = [
    {
      title: "Design 101",
      content: "Expert Guide",
      icon: "/dsn.png",
      link: "/software-dev-expert-guide"
    },
    {
      title: "Modern UI/UX Rules",
      content: "Expert Guide",
      icon: "/dsn.png",
      link: "/software-dev-expert-guide"
    },
    {
      title: "Human Centered Design",
      content: "Expert Guide",
      icon: "/dsn.png",
      link: "/software-dev-expert-guide"
    }
  ];

  const digitalMarketingData = [
    {
      title: "Digital Marketing",
      content: "Expert Guide",
      icon: "/dgl.png",
      link: "/software-dev-expert-guide"
    },
    {
      title: "SEO",
      content: "Master SEO Techniques",
      icon: "/dgl.png",
      link: "/software-dev-expert-guide"
    }
  ];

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

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Software Dev":
        return (
          <>
            {softwareDevData.map((item, index) => (
              <MakeMoneyContent key={index}>
                <Box sx={{ display: "flex", gap: "15px" }}>
                  <Image src={item.icon} alt="icon" width={50} height={50} />
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px"
                    }}
                  >
                    <span className="heading">{item.title}</span>
                    <span className="contentxt">{item.content}</span>
                  </Box>
                </Box>
                <Link href={item.link} passHref target="_blank">
                  <span className="moretext">Read More</span>
                </Link>
              </MakeMoneyContent>
            ))}
            <BootcampWrapper>
              <BootcampCard>
                <TrendingBox>
                  <Box
                    sx={{
                      fontFamily: "DM Sans",
                      fontWeight: "700",
                      fontSize: "16px",
                      color: "#FFFFFF"
                    }}
                  >
                    Bootcamps
                  </Box>
                  <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
                </TrendingBox>
                {newsData.map((news, index) => (
                  <BootcampCategory key={index}>
                    <CampCategoryTitle>
                      <Image
                        src={news.icon}
                        width={10}
                        height={11}
                        alt="moreIcon"
                      />
                      <Box>
                        <span>{news.time}</span>
                      </Box>
                    </CampCategoryTitle>
                    <CampCategoryText>{news.text}</CampCategoryText>
                  </BootcampCategory>
                ))}

                <span className="seemore">Read More</span>
              </BootcampCard>
            </BootcampWrapper>
          </>
        );
      case "Design":
        return designData.map((item, index) => (
          <MakeMoneyContent key={index}>
            <Box sx={{ display: "flex", gap: "15px" }}>
              <Image src={item.icon} alt="icon" width={50} height={50} />
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                <span className="heading">{item.title}</span>
                <span className="contentxt">{item.content}</span>
              </Box>
            </Box>
            <Link href={item.link} passHref target="_blank">
              <span className="moretext">Read More</span>
            </Link>
          </MakeMoneyContent>
        ));
      case "Digital Marketing":
        return digitalMarketingData.map((item, index) => (
          <MakeMoneyContent key={index}>
            <Box sx={{ display: "flex", gap: "15px" }}>
              <img src={item.icon} alt="icon" />
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                <span className="heading">{item.title}</span>
                <span className="contentxt">{item.content}</span>
              </Box>
            </Box>
            <Link href={item.link} passHref target="_blank">
              <span className="moretext">Read More</span>
            </Link>
          </MakeMoneyContent>
        ));
      default:
        return null;
    }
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
      {renderContent()}
      {/* Mentorship content, same as before */}
      <BootcampWrapper>
        <Container>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              minWidth: "220px",
              height: "160px",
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
                  sx={{ color: "#fff", fontSize: "14px", fontWeight: "600" }}
                >
                  X SPACES
                </Typography>
                <Typography
                  sx={{ color: "#8E8E92", fontSize: "12px", fontWeight: "400" }}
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
                  sx={{ color: "#fff", fontSize: "14px", fontWeight: "600" }}
                >
                  FORUM
                </Typography>
                <Typography
                  sx={{ color: "#8E8E92", fontSize: "12px", fontWeight: "400" }}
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
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              minWidth: "220px",
              height: "160px",
              background: "#18181C",
              border: "1px solid gray",
              padding: "21px 30px",
              borderRadius: "10px"
            }}
          >
            <Box sx={{ display: "flex", gap: "20px" }}>
              <Image src={"zoom.svg"} width={51} height={50} alt="" />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "5px",
                  alignItems: "flex-start"
                }}
              >
                <Typography
                  sx={{ color: "#fff", fontSize: "14px", fontWeight: "600" }}
                >
                  ZOOM
                </Typography>
                <Typography
                  sx={{ color: "#8E8E92", fontSize: "12px", fontWeight: "400" }}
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
      {/* <BootcampWrapper>
        <BootcampCard sx={{ background: "black" }}>
          <Container>
            <MentorshipCard>
              <ImgContainer bgImage="mentor.png/" />
              <MentorshipContent>
                <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Image src={"/ng.svg"} width={13} height={10} alt="" />
                  <span className="ngenitext">By NGENI LABS</span>
                </Box>
                <span className="contenttext">AI For Humanity Mentorship</span>
              </MentorshipContent>
            </MentorshipCard>
            <MentorshipCard>
              <ImgContainer bgImage="mentor.png/" />
              <MentorshipContent>
                <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <Image src={"/ng.svg"} width={13} height={10} alt="" />
                  <span className="ngenitext">By NGENI LABS</span>
                </Box>
                <span className="contenttext">AI For Humanity Mentorship</span>
              </MentorshipContent>
            </MentorshipCard>
          </Container>
        </BootcampCard>
      </BootcampWrapper> */}
    </MakeMoneyContainer>
  );
};

export default MakeMoney;
