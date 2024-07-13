import React from "react";
import {
  ConnectBox,
  ConnectBtn,
  MenuBox,
  NotificationBadge,
  SearchBox,
  SearchBoxContainer,
  SearchIconWrapper,
  SearchInput,
  SearchInputWrapper,
  TopNavbarContainer,
  TopNavbarWrapper,
} from "@/styles/TopNavBar/TopNav-styles";
import Image from "next/image";
import { Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";

const TopNavBar = () => {
  return (
    <TopNavbarContainer>
      <TopNavbarWrapper>
        <SearchBox>
          <MenuBox>
            <Image src="/svg/MenuIcon.svg" height={25} width={25} alt="menu" />
          </MenuBox>
          <SearchBoxContainer>
            <SearchInputWrapper>
              <SearchInput
                placeholder="Search..."
                inputProps={{ "aria-label": "search" }}
              />
            </SearchInputWrapper>
            <SearchIconWrapper>
              <SearchIcon sx={{ color: "#6C7293", cursor: "pointer" }} />
            </SearchIconWrapper>
          </SearchBoxContainer>
        </SearchBox>
        <ConnectBox>
          {/* <ConnectBtn>
            Connect Wallet
            <Image src="/svg/Wallet.svg" height={15} width={15} alt="wallet" />
          </ConnectBtn> */}
          <ConnectButton
            label="Connect Wallet"
            accountStatus={{
              smallScreen: "avatar",
              largeScreen: "full",
            }}
            chainStatus="name"
            showBalance={false}
          />
          <Box>
            <NotificationBadge overlap="circular" variant="dot">
              <NotificationsIcon style={{ color: "#FFFFFF" }} />
            </NotificationBadge>
          </Box>
        </ConnectBox>
      </TopNavbarWrapper>
    </TopNavbarContainer>
  );
};

export default TopNavBar;
