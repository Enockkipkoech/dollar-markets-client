import React from "react";
import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import { Box, IconButton, styled, useTheme } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import ModalWithDropdown from "./MenuDropdown";
import SyncAltIcon from "@mui/icons-material/SyncAlt";

const WalletIcon = ({
  fillColor,
  onClick,
}: {
  fillColor?: string;
  onClick: () => void;
}) => {
  return (
    <Box onClick={onClick} sx={{ display: "flex" }}>
      <svg
        width="20"
        height="21"
        viewBox="0 0 20 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.8333 9.79175H5.83331"
          stroke={fillColor ? fillColor : "white"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1.66669 9.7917V5.9417C1.66669 4.2417 3.04169 2.8667 4.74169 2.8667H9.42502C11.125 2.8667 12.5 3.92503 12.5 5.62503"
          stroke={fillColor ? fillColor : "white"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5667 10.6667C14.15 11.0667 13.95 11.6833 14.1167 12.3166C14.325 13.0916 15.0917 13.5833 15.8917 13.5833H16.6667V14.7917C16.6667 16.6333 15.175 18.125 13.3334 18.125H5.00002C3.15835 18.125 1.66669 16.6333 1.66669 14.7917V8.95833C1.66669 7.11667 3.15835 5.625 5.00002 5.625H13.3334C15.1667 5.625 16.6667 7.125 16.6667 8.95833V10.1666H15.7667C15.3 10.1666 14.875 10.35 14.5667 10.6667Z"
          stroke={fillColor ? fillColor : "white"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.3333 11.0166V12.7333C18.3333 13.2 17.95 13.5833 17.475 13.5833H15.8667C14.9667 13.5833 14.1417 12.925 14.0667 12.025C14.0167 11.5 14.2167 11.0083 14.5667 10.6667C14.875 10.35 15.3 10.1666 15.7667 10.1666H17.475C17.95 10.1666 18.3333 10.55 18.3333 11.0166Z"
          stroke={fillColor ? fillColor : "white"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Box>
  );
};

const TopNavbar = () => {
  const router = useRouter();
  const theme = useTheme();

  return (
    <NavContainer>
      <NavWrapper>
        <img
          src="/logo1.svg"
          alt="logo"
          className="logo"
          onClick={() => router.push("/")}
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <IconBtnWrapper>
            <SyncAltIcon
              sx={{
                color: router.pathname.startsWith("/instant-pay")
                  ? theme.palette.secondary.main
                  : theme.palette.primary.main,
              }}
              onClick={() => router.push("/instant-pay/ip2p")}
            />
          </IconBtnWrapper>
          <IconBtnWrapper>
            <WalletIcon
              fillColor={
                router.pathname.startsWith("/wallet")
                  ? theme.palette.secondary.main
                  : ""
              }
              onClick={() => router.push("/wallet")}
            />
          </IconBtnWrapper>

          <IconBtnWrapper>
            <ModalWithDropdown />
          </IconBtnWrapper>
        </Box>
      </NavWrapper>
    </NavContainer>
  );
};

export default TopNavbar;

const IconBtnWrapper = styled(IconButton)(({ theme }) => ({
  padding: "2px",
  color: theme.palette.secondary.main,
  borderRadius: "50%",
}));
