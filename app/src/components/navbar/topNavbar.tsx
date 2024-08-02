import React, { useState } from "react";
import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import { Box } from "@mui/material";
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
    <NavContainer sx={{ height: "54px", position: "relative" }}>
      {/* <NavWrapper>
        <img
          src="/logo1.svg"
          alt="logo"
          className="logo"
          onClick={() => router.push("/")}
          style={{ marginLeft: "20px" }}
        />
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
            src="/nav/arrow.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/instant-pay/ip2p")}
          />

          <Image
            src="/nav/wallet.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/wallet")}
          />

          <Image
            src="/nav/menu.svg"
            alt="menu icon"
            width={15}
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
