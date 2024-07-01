import React, { useState } from "react";
import {
  SquadContainer,
  SquadData,
  SquadDetails,
  SquadLabel,
  SquadTab,
  SquadTabs,
  SquadText,
  SquadTopic,
  SquadWrapper,
} from "@/styles/sapp-styles/miniApp-styles";
import { Box, Typography } from "@mui/material";
import { BtnJoin } from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import { styled } from "@mui/system";
import Posts from "./Posts";
import Competitions from "./Competitions";
import Analysis from "./Analysis";
import Signals from "./Signals";

const OverlappingImages = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",

  "& img": {
    position: "relative",
    marginLeft: -6,
    borderRadius: "50%",
  },

  "& img:first-of-type": {
    marginLeft: 0,
  },
}));

const Squad = () => {
  const tabs = [
    { label: "Posts", component: <Posts /> },
    { label: "Signals", component: <Signals /> },
    { label: "Competitions", component: <Competitions /> },
    { label: "Analysis", component: <Analysis /> },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].label);

  const handleTabClick = (tabLabel: string) => {
    setActiveTab(tabLabel);
  };

  return (
    <SquadContainer>
      <SquadWrapper>
        <SquadLabel />
        <SquadDetails>
          <SquadTopic>Satoshi Degens</SquadTopic>
          <SquadData>
            <OverlappingImages>
              <Image
                src="/traderProfile.jpg"
                height={25}
                width={25}
                alt="Trader Profile"
              />
              <Image
                src="/traderProfile.jpg"
                height={25}
                width={25}
                alt="Trader Profile"
              />
              <Image
                src="/traderProfile.jpg"
                height={25}
                width={25}
                alt="Trader Profile"
              />
            </OverlappingImages>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "12px",
                fontFamily: "Montserrat",
                color: "#575B66",
              }}
            >
              230 Members
            </Typography>
            <BtnJoin>Join</BtnJoin>
          </SquadData>
          <SquadText>
            Welcome to the Satoshi Degens Community. Here, we share market
            strategies, News, insights and participate in Trading Challenges and
            bounties. Join Us!
          </SquadText>
        </SquadDetails>

        <SquadTabs>
          <SquadTab>
            {tabs.map((tab, index) => (
              <div
                key={index}
                className={`tab ${activeTab === tab.label ? "active" : ""}`}
                onClick={() => handleTabClick(tab.label)}
              >
                {tab.label}
              </div>
            ))}
          </SquadTab>
          <div className="tab-content">
            {tabs.map((tab, index) => (
              <React.Fragment key={index}>
                {activeTab === tab.label && tab.component}
              </React.Fragment>
            ))}
          </div>
        </SquadTabs>
      </SquadWrapper>
    </SquadContainer>
  );
};

export default Squad;
