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
import { Box } from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";

interface NewsItem {
  icon: string;
  time: string;
  text: string;
}
const MakeMoney = () => {
  const [activeTab, setActiveTab] = useState("Sofware Dev");

  const tabs = ["Sofware Dev", "Design", "Digital marketing"];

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
            ))
                }            

        </BootcampCard>
      </BootcampWrapper>
    </MakeMoneyContainer>
  );
};

export default MakeMoney;
