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
  link: string;
}
const MakeMoney = () => {
  const [activeTab, setActiveTab] = useState("Software Dev");

  const tabs = [
    "Software Dev",
    "Data Science & AI",
    "Design",
    "Digital Marketing"
  ];
  const router = useRouter();

  const softwareDevData = [
    {
      title: "Blockchain Developer Course",
      content: "Blockchain Developer Course Curriculum",
      icon: "/sw.png",
      link: "https://docs.google.com/document/d/1A11EK94TY2taSWtOkNU7VaV194MCcQfN3Mtsj1TqutY/edit?usp=sharing"
    },
    {
      title: "Web 3 Programming languages",
      content: "Comprehensive key programming languages",
      icon: "/sw.png",
      link: "https://docs.google.com/document/d/11vy9qqP00pzqaxntZOdWXDeQKJ5ZOO_115QflzwmXoI/edit?usp=sharing"
    },
    {
      title: "Trending Topics in software development 2024",
      content: "The software development landscape is constantly evolving...",
      icon: "/sw.png",
      link: "https://docs.google.com/document/d/11vy9qqP00pzqaxntZOdWXDeQKJ5ZOO_115QflzwmXoI/edit?usp=sharing"
    }
  ];

  const dataScience = [
    {
      title: "Data Science and Artificial Intelligence Curriculum.",
      content:
        "Data science is a rapidly developing field that involves computational principles...",
      icon: "/sw.png",
      link: "https://docs.google.com/document/d/1BIgEyrecLKk0YCS8QZdEEnw2G4ZYScyQIq4NvsYM6ig/edit?usp=sharing"
    },
    {
      title: "Most popular Data Science and AI languages",
      content:
        "Data Science and AI fields rely on various programming languages to handle data manipulation...",
      icon: "/sw.png",
      link: "https://docs.google.com/document/d/15HqsOTO52c6yHuu0_f1FzsbhAJDivBQaTlw0eELE3_Q/edit?usp=sharing"
    },
    {
      title: "Trending topics on Data Science and AI",
      content:
        "Data Science and Artificial Intelligence (AI) are rapidly evolving fields, with new trends...",
      icon: "/sw.png",
      link: "https://docs.google.com/document/d/1y1G65lXeOU4ZsCSMJY1pzgQ2DKnujL5O3wYQZe4wHEs/edit?usp=sharing"
    }
  ];

  const designData = [
    {
      title: "Design 101",
      content:
        "Websites are essential in providing an image for an individual, institution, business ...",
      icon: "/dsn.png",
      link: "/software-dev-expert-guide"
    },
    {
      title: "Modern UI/UX Rules",
      content:
        "Modern UI/UX design focuses on creating user interfaces and experiences...",
      icon: "/dsn.png",
      link: "/https://docs.google.com/document/d/1nwDr7VSkzBXyV1JXZEm8rK7QYgA9qwz3DgCiONRije4/edit?usp=sharing"
    },
    {
      title: "Key features of Human Centered Design",
      content:
        "Human-Centered Design (HCD) is an approach to problem-solving and design...",
      icon: "/dsn.png",
      link: "https://docs.google.com/document/d/1eKVELG6NmO5SejfTnTrRI-r0cJGnV12OGaSKM-BtaJQ/edit?usp=sharing"
    }
  ];

  const digitalMarketingData = [
    {
      title: "DIGITAL MARKETING",
      content:
        "Digital Marketing is the selling and promoting of products, services...",
      icon: "/dgl.png",
      link: "https://docs.google.com/document/d/1vzylN8Ud8xhUTHXaLUHPysV3GZtzBZzfr9iAck3V9BQ/edit?usp=sharing"
    },
    {
      title: "Tiktok for marketing",
      content:
        "TikTok has rapidly become a powerful platform for marketing due to its..",
      icon: "/dgl.png",
      link: "https://docs.google.com/document/d/1LO26dkuNzdhAFZqfPMytdmCPJURhtQU5dolCZ77cr14/edit?usp=sharingsss"
    },
    {
      title: "Trending marketing strategies",
      content:
        "Marketing strategies continue to evolve rapidly, driven by changes in technology...",
      icon: "/dgl.png",
      link: "https://docs.google.com/document/d/1zEHgXcYVCM67Jxf-KVoFgLYrLI0p8LshoJBceYEMwSc/edit?usp=sharing"
    }
  ];

  const devBootcampData: NewsItem[] = [
    {
      icon: "/date.png",
      time: "Ongoing",
      text: "Zindua School",
      link: "https://zinduaschool.com/"
    },
    {
      icon: "/date.png",
      time: "Ongoing",
      text: "TechCamp Kenya ",
      link: "https://techcamp.co.ke/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 6 weeks",
      text: "African Leadership Accelerator (ALX) ",
      link: "https://www.alxafrica.com/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Akira Chix",
      link: "https://akirachix.com/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Lake Hub",
      link: "https://www.lakehub.co.ke/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Moringa school",
      link: "https://moringaschool.com/"
    }
  ];

  const designEvents = [
    {
      icon: "/date.png",
      time: "Saturday, June 29",
      text: "Design Fundamentals for User Experience (UX)",
      link: "https://www.eventbrite.com/e/design-fundamentals-for-user-experience-ux-registration-928096741337"
    },
    {
      icon: "/date.png",
      time: "Ongoing",
      text: "Upcoming Events for Graphic Design in Nairobi",
      link: "https://allevents.in/nairobi/graphic%20design"
    },
    {
      icon: "/date.png",
      time: "SAT, JUN 22 · 4:00 PM EAT",
      text: "Prepare Students for UNEB Web Design",
      link: "https://www.meetup.com/masaka-wordpress-meetup/events/301397492/?recId=673a5c4b-9406-4fae-952d-dd476fd4f792&recSource=keyword_search&searchId=158039cf-8960-45f1-8f3c-40ded19467ab"
    }
  ];
  const marketingEvents = [
    {
      icon: "/date.png",
      time: "Thursday, July 18",
      text: "The Fundamentals Of An Effective Marketing Strategy",
      link: "https://www.eventbrite.co.uk/e/the-fundamentals-of-an-effective-marketing-strategy-training-tech-combo-tickets-927696754967"
    },
    {
      icon: "/date.png",
      time: "Saturday, June 22",
      text: "Free Online Trading Workshop (1hr)",
      link: "https://www.eventbrite.com/e/free-online-trading-workshop-1hr-tickets-923442510407"
    },
    {
      icon: "/date.png",
      time: "Wednesday, July 10",
      text: "Digital Marketing Masterclass",
      link: "https://www.eventbrite.co.uk/e/digital-marketing-masterclass-tickets-913726258837"
    },
    {
      icon: "/date.png",
      time: "Monday, June 24, 2024 7:00 PM to 9:00 PM EAT",
      text: "How to Take a Value Proposition to Finding Product Market Fit",
      link: "https://www.meetup.com/nairobi-startup-founder-101/events/301509812/?recId=3f001018-e6df-4167-9383-bc22bc580c82&recSource=keyword_search&searchId=b902e9c1-90dc-447b-b8ea-4e99daa3ea44"
    }
  ];

  const aIBootcamp = [
    {
      icon: "/date.png",
      time: "Sep 2nd (Full-Time) or Jul 1st (Part-Time)",
      text: "Learnly ",
      link: "https://www.learnlyafrica.com/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 12:30 PM EAT",
      text: "Moringa School ",
      link: "https://moringaschool.com/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 6 weeks",
      text: "Ubunifu College ",
      link: "https://ubunifucollege.com/"
    },
    {
      icon: "/date.png",
      time: "Fri, Jun 21 · 6 weeks",
      text: "Noble prog  ",
      link: "https://www.nobleprog.co.ke/artificial-intelligence-ai-training"
    }
  ];

  const devHackathons = [
    {
      title: "Dekut Hack",
      content:
        "Dekut Hack is an event to create impactful solutions to real world problems through tech.",
      icon: "/hk.png",
      link: "https://www.eventbrite.com/e/dekut-hack-tickets-907442002457?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term="
    },
    {
      title: "The Godless Corner",
      content:
        "The Godless Corner is a monthly event that provides excellent networking opportunities for atheists, spiritualists, and free thinkers.",
      icon: "/hk.png",
      link: "https://www.eventbrite.com/e/the-godless-corner-tickets-174718256007?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term="
    },
    {
      title: "Understanding Web hosting & Domain Names",
      content: "Understanding Web hosting & Domain Names",
      icon: "/hk.png",
      link: "https://www.eventbrite.com/e/understanding-web-hosting-domain-names-tickets-95568601259?utm-campaign=social&utm-content=attendeeshare&utm-medium=discovery&utm-term="
    }
  ];

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      // sw dev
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
            <Box
              sx={{
                display: "flex",
                width: "100%",
                fontFamily: "DM Sans",
                fontWeight: "700",
                fontSize: "16px",
                color: "#FFFFFF",
                textAlign: "start"
              }}
            >
              Hackathons
            </Box>
            {devHackathons.map((item, index) => (
              <Link href={item.link} key={index} passHref target="_blank">
                <MakeMoneyContent>
                  <Box sx={{ display: "flex", gap: "15px" }}>
                    <Image
                      src={item.icon}
                      alt="icon"
                      width={50}
                      height={50}
                      style={{ borderRadius: "5px" }}
                    />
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
                </MakeMoneyContent>
              </Link>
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
                {devBootcampData.map((news, index) => (
                  <Link href={news.link} key={index} passHref target="_blank">
                    {/* <a style={{ textDecoration: 'none', color: 'inherit' }}> */}
                    <BootcampCategory>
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
                    {/* </a> */}
                  </Link>
                ))}

                <span className="seemore">Read More</span>
              </BootcampCard>
            </BootcampWrapper>
          </>
        );

      // data science and ai
      case "Data Science & AI":
        return (
          <>
            {dataScience.map((item, index) => (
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
                {aIBootcamp.map((news, index) => (
                  <Link href={news.link} key={index} passHref target="_blank">
                    {/* <a style={{ textDecoration: 'none', color: 'inherit' }}> */}
                    <BootcampCategory>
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
                    {/* </a> */}
                  </Link>
                ))}
              </BootcampCard>
            </BootcampWrapper>
          </>
        );
      // design
      case "Design":
        return (
          <>
            {designData.map((item, index) => (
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
                    Upcoming Events
                  </Box>
                  <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
                </TrendingBox>
                {designEvents.map((news, index) => (
                  <Link href={news.link} key={index} passHref target="_blank">
                    {/* <a style={{ textDecoration: 'none', color: 'inherit' }}> */}
                    <BootcampCategory>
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
                    {/* </a> */}
                  </Link>
                ))}
              </BootcampCard>
            </BootcampWrapper>
          </>
        );
      case "Digital Marketing":
        return (
          <>
            {digitalMarketingData.map((item, index) => (
              <MakeMoneyContent key={index}>
                <Box sx={{ display: "flex", gap: "15px" }}>
                  <img src={item.icon} alt="icon" />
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
                    Upcoming Events
                  </Box>
                  <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
                </TrendingBox>
                {marketingEvents.map((news, index) => (
                  <Link href={news.link} key={index} passHref target="_blank">
                    {/* <a style={{ textDecoration: 'none', color: 'inherit' }}> */}
                    <BootcampCategory>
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
                    {/* </a> */}
                  </Link>
                ))}
              </BootcampCard>
            </BootcampWrapper>
          </>
        );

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
              <Link href={"https://x.com/dollarapp260"} target="_blank">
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
                window.open(
                  "https://calendly.com/d/cn6t-svk-y5y/speak-to-an-expert",
                  "_blank",
                  "noopener,noreferrer"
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
