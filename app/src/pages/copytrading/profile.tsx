import React, { useState } from "react";
import {
  ProfileImage,
  ProfileImageWrapper,
  ProfileSocials,
  ProfileSocialsText,
  SocialContainer,
  SquadContainer,
  SquadLabel,
  SquadTab,
  SquadTabs,
  SquadWrapper,
} from "@/styles/sapp-styles/miniApp-styles";
import Image from "next/image";
import { StateCardHeader } from "@/styles/sapp-styles/traderHeader-styles";
import { Box, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WorkIcon from "@mui/icons-material/Work";
import Posts from "@/components/sapp/Posts";
import Signals from "@/components/sapp/Signals";
import Competitions from "@/components/sapp/Competitions";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";

const Profile = () => {
  const tabs = [
    { label: "Posts", component: <Posts /> },
    { label: "Signals", component: <Signals /> },
    { label: "Competitions", component: <Competitions /> },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].label);

  const handleTabClick = (tabLabel: string) => {
    setActiveTab(tabLabel);
  };
  return (
    <DefaultLayout noPadding>
      <SquadContainer>
        <SquadWrapper>
          <Box sx={{ position: "relative", mb: 8 }}>
            <SquadLabel
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
              }}
            >
              <ProfileImageWrapper>
                <ProfileImage
                  src="/traderProfile.jpg"
                  alt=""
                  layout="fill"
                  objectFit="cover"
                />
              </ProfileImageWrapper>
            </SquadLabel>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              position: "relative",
              padding: "10px 15px",
              marginY: 2,
              gap: "20px",
            }}
          >
            <StateCardHeader>
              <Box sx={{ display: "flex", gap: "15px" }}>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Box
                    sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "15px",
                        fontFamily: "Montserrat",
                      }}
                    >
                      Lil Madiba
                    </Typography>
                    <Image src="/Verify.svg" height={15} width={15} alt="" />
                    <span
                      style={{
                        color: "#575B66",
                        fontWeight: 400,
                        fontFamily: "Montserrat",
                        fontSize: "12px",
                      }}
                    >
                      &#xb7;&#xa0;23h
                    </span>
                  </Box>
                  <Typography
                    sx={{
                      color: "#575B66",
                      fontWeight: 500,
                      fontFamily: "Montserrat",
                      fontSize: "12px",
                    }}
                  >
                    @antonio
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  border: "1px solid white",
                  borderRadius: "8px",
                  padding: "5px 15px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: "12px",
                }}
              >
                Follow +
              </Box>
            </StateCardHeader>
            <ProfileSocials>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <SocialContainer>
                  <LocationOnIcon sx={{ height: 20, width: 20 }} />{" "}
                  <ProfileSocialsText>Kenya</ProfileSocialsText>
                </SocialContainer>
                <SocialContainer>
                  {" "}
                  <WorkIcon sx={{ height: 20, width: 20 }} />{" "}
                  <ProfileSocialsText>Trader</ProfileSocialsText>
                </SocialContainer>
                <ProfileSocialsText>32 Followers</ProfileSocialsText>
              </Box>
              <ProfileSocialsText sx={{ color: "#fff" }}>
                Just a Trader and crypto enthusiast
              </ProfileSocialsText>
            </ProfileSocials>
          </Box>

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
    </DefaultLayout>
  );
};

export default withAuth(Profile);
