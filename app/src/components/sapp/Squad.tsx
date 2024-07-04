import React, { useState } from "react";
import {
  CustomDialog,
  CustomDialogActions,
  CustomDialogContent,
  CustomDialogTitle,
  MenuLinks,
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
import { Box, IconButton, Menu, Typography } from "@mui/material";
import { BtnJoin } from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import { styled } from "@mui/system";
import Posts from "./Posts";
import Competitions from "./Competitions";
import Analysis from "./Analysis";
import Signals from "./Signals";
import DefaultLayout from "../layouts";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  WhatsappShareButton,
  TwitterShareButton,
  WhatsappIcon,
  TwitterIcon,
  InstapaperIcon,
  InstapaperShareButton,
  TelegramIcon,
  TelegramShareButton,
} from "react-share";
import { useRouter } from "next/router";

export const OverlappingImages = styled(Box)(() => ({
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

const CustomTabContent = styled(Box)({
  overflowY: "auto",
  height: "calc(100vh - 300px)",
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  "&::-webkit-scrollbar": {
    display: "none",
  },
});

const Squad = () => {
  const tabs = [
    { label: "Posts", component: <Posts /> },
    { label: "Signals", component: <Signals /> },
    { label: "Competitions", component: <Competitions /> },
    { label: "Analysis", component: <Analysis /> },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].label);
  const [openShareDialog, setOpenShareDialog] = useState(false);

  const router = useRouter();
  const { squad: squadName, status } = router.query;

  console.log("status", status);

  const handleTabClick = (tabLabel: string) => {
    setActiveTab(tabLabel);
  };

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const urlToShare = "https://dollarapp.me/"; // The URL you want to share
  const twitterInviteUrl = "https://twitter.com/messages/compose?recipient_id="; // Replace with the actual Twitter invite URL

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (index: number) => {
    setSelectedIndex(index);
    handleClose();
  };

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(urlToShare)
      .then(() => {
        alert("Link copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
    handleMenuItemClick(0);
  };

  const handleShareClick = () => {
    setOpenShareDialog(true);
    handleMenuItemClick(1);
  };

  const handleShareDialogClose = () => {
    setOpenShareDialog(false);
  };

  const handleInviteMembers = () => {
    window.open(twitterInviteUrl, "_blank");
    handleMenuItemClick(2);
  };

  const [joined, setJoined] = useState<boolean>(false);

  const handleJoinClick = () => {
    setJoined(!joined);
  };

  return (
    <DefaultLayout noPadding>
      <SquadContainer sx={{ display: "flex", flexDirection: "column" }}>
        <SquadWrapper>
          <SquadLabel />
          <SquadDetails>
            <SquadTopic>{squadName}</SquadTopic>
            <SquadData>
              <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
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
              </Box>
              <Box
                sx={{
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BtnJoin onClick={handleJoinClick}>
                  {status ? "Joined" : "Join"}
                </BtnJoin>
                <Box>
                  <IconButton onClick={handleClick}>
                    <MoreVertIcon
                      sx={{ height: 20, width: 20, cursor: "pointer" }}
                    />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    sx={{
                      "& .MuiPaper-root": {
                        display: "flex",
                        justifyContent: "space-between",
                        backgroundColor: "#1E1E24",
                        borderRadius: "8px",
                        gap: "15px",
                      },
                    }}
                  >
                    <MenuLinks
                      selected={selectedIndex === 0}
                      onClick={handleCopyLink}
                    >
                      Copy Link
                      <Image
                        src="/CopyIcon.svg"
                        height={15}
                        width={15}
                        alt=""
                      />
                    </MenuLinks>
                    <MenuLinks
                      selected={selectedIndex === 1}
                      onClick={handleShareClick}
                    >
                      Share
                      <Image
                        src="/ShareIcon.svg"
                        height={15}
                        width={15}
                        alt=""
                      />
                    </MenuLinks>
                    <MenuLinks
                      selected={selectedIndex === 2}
                      onClick={handleInviteMembers}
                    >
                      Invite Members
                      <Image
                        src="/AddMember.svg"
                        height={15}
                        width={15}
                        alt=""
                      />
                    </MenuLinks>
                  </Menu>
                  <CustomDialog
                    open={openShareDialog}
                    onClose={handleShareDialogClose}
                  >
                    <CustomDialogTitle>Share</CustomDialogTitle>
                    <CustomDialogContent>
                      <TwitterShareButton url={urlToShare}>
                        <TwitterIcon size={32} round />
                      </TwitterShareButton>
                      <WhatsappShareButton url={urlToShare}>
                        <WhatsappIcon size={32} round />
                      </WhatsappShareButton>
                      <InstapaperShareButton url={urlToShare}>
                        <InstapaperIcon size={32} round />
                      </InstapaperShareButton>
                      <TelegramShareButton url={urlToShare}>
                        <TelegramIcon size={32} round />
                      </TelegramShareButton>
                    </CustomDialogContent>
                    <CustomDialogActions>
                      <BtnJoin
                        sx={{
                          background: "#000",
                          color: "#fff",
                          padding: "1rem 3rem",
                          fontSize: "14px",
                          borderRadius: "10px",
                        }}
                        onClick={handleShareDialogClose}
                      >
                        Close
                      </BtnJoin>
                    </CustomDialogActions>
                  </CustomDialog>
                </Box>
              </Box>
            </SquadData>
            <SquadText>
              Welcome to the Satoshi Degens Community. Here, we share market
              strategies, News, insights and participate in Trading Challenges
              and bounties. Join Us!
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
            <div
              className="tab-content"
              style={{ overflowY: "hidden", height: "calc(100vh - 300px)" }}
            >
              {tabs.map((tab, index) => (
                <React.Fragment key={index}>
                  {activeTab === tab.label && (
                    <CustomTabContent>{tab.component}</CustomTabContent>
                  )}
                </React.Fragment>
              ))}
            </div>
          </SquadTabs>
        </SquadWrapper>
      </SquadContainer>
    </DefaultLayout>
  );
};

export default Squad;
