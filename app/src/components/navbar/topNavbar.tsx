import React, { useState } from "react";
import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import ModalWithDropdown from "./MenuDropdown";
import CurvedShape from "../../../public/homepage2/CurvedShape";

const TopNavbar = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <NavContainer>
      <NavWrapper>
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            zIndex: 2,
            padding: "0 20px",
            height: "100%",

            // "&::before": {
            //   content: '""',
            //   position: "absolute",
            //   top: 0,
            //   left: "-20px",
            //   width: "calc(100% + 40px)",
            //   height: "100%",
            //   zIndex: -1,
            //   background: "#131316",
            //   clipPath: "path('M0 0 C50 10, 170 -5, 325 10 C400 85, 400 60, 450 20 V100 H0 Z')",
            // },
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "5px",
              alignItems: "flex-start",
              height: "20px",
              paddingRight: "5px",
            }}
          >
            <Image src="/nav/dropDown.svg" height={10} width={10} alt="" />
            <Image src="/nav/flag.svg" width={21} height={15} alt="" />
          </Box>
          <Typography
            sx={{
              color: "white",
              fontWeight: 300,
              display: "flex",
              gap: "2px",
              fontSize: "1.1rem",
              alignItems: "flex-start",
            }}
          >
            <span
              style={{
                color: "#D6FC3E",
                fontSize: "10px",
                fontWeight: "400",
                lineHeight: "1.4rem",
              }}
            >
              KES
            </span>
            128.7
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: "2px",
              flexDirection: "column",
              paddingTop: "8px",
            }}
          >
            <Image src="/nav/live.gif" height={12} width={12} alt="" />
            <Typography
              sx={{
                color: "white",
                height: "3px",
                width: "10px",
                fontSize: "7px",
              }}
            >
              {" "}
              LIVE
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            "& img": {
              cursor: "pointer",
              backdropFilter: "blur(5px)",
              "&:last-of-type": {
                marginRight: "0",
                gap: "0px",
              },
            },
          }}
        >
          <Image
            src="/nav/arrow-2.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/instant-pay/ip2p")}
          />

          <Image
            src="/nav/wallet-3.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/wallet")}
          />

          <Image
            src="/nav/user.svg"
            alt="menu icon"
            width={20}
            height={20}
            onClick={handleOpen}
            style={{ cursor: "pointer" }}
          />

          <ModalWithDropdown open={open} handleClose={handleClose} />
        </Box>
      </NavWrapper> */}

      <CurvedShape />
      <Box
        sx={{
          position: "absolute",
          background: "#000",
          width: "100%",
        }}
      ></Box>
    </NavContainer>
  );
};

export default TopNavbar;
