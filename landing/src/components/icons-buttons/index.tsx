/* eslint-disable @next/next/no-img-element */
import React from "react";
import { IconsButtonsBox } from "./styles";
import { Box } from "@mui/material";

const icons = [
  { src: "/icon-buttons/earn.svg", alt: "Earn Icon" },
  { src: "/icon-buttons/wallet.svg", alt: "Wallet Icon" },
  { src: "/icon-buttons/swap.svg", alt: "Swap Icon" },
  { src: "/icon-buttons/trade.svg", alt: "Trade Icon" },
];

const IconsButtons = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        backgroundColor: "#131316",
      }}
    >
      <IconsButtonsBox>
        {icons.map((icon, index) => (
          <Box key={index} className="subBox">
            <Box className="inner_box">
              <img src={icon.src} alt={icon.alt} />
            </Box>
          </Box>
        ))}
      </IconsButtonsBox>
    </Box>
  );
};

export default IconsButtons;
