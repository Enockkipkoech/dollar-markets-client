import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import { Box, Menu, MenuItem, styled, Typography } from "@mui/material";
import Image from "next/image";
import FeedCardComponent from "./feedCardComponent";
import withAuth from "@/wraps/withAuth";
import Kenya from "../../../public/nav/flag.svg";
import Uganda from "../../../public/uganda.webp";
import Burundi from "../../../public/burundi.webp";
import Rwanda from "../../../public/rwanda.webp";
import Tanzania from "../../../public/tanzania.webp";

const DollarFeeds = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  width: "100%",
  margin: "2rem 0",
}));

const flags = [
  { name: "Kenya", src: Kenya },
  { name: "Burundi", src: Burundi },
  { name: "Rwanda", src: Rwanda },
  { name: "Tanzania", src: Tanzania },
  {name: "Uganda", src: Uganda},
];

const index = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCountry, setSelectedCountry] = useState<string>("Kenya");

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFlagSelect = (country: string) => {
    setSelectedCountry(country);
    handleClose();
  };

  const open = Boolean(anchorEl);
  return (
    <DefaultLayout>
      <DollarFeeds>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontWeight: 700,
              fontSize: "32px",
            }}
          >
            <span style={{ color: "#D6FC3E" }}>Dollar</span> Insights
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: "7px",
              alignItems: "center",
              paddingRight: "5px",
              background: "#212126",
              padding: "8px 15px",
              borderRadius: "20px",
            }}
            onClick={handleClick}
          >
            <Image
              src="/nav/dropDown.svg"
              height={10}
              width={10}
              alt="dropDown"
            />
            <Image
              src={
                flags.find((flag) => flag.name === selectedCountry)?.src ||
                Kenya.src
              }
              width={25}
              height={25}
              alt="Selected flag"
              quality={100}
              layout="fixed"
              objectFit="contain"
            />
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            sx={{
              zIndex: 1300,
              "& .MuiPaper-root": {
                backgroundColor: "#2E3B55",
                borderRadius: "8px",
                boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
              },
            }}
          >
            {flags.map((flag) => (
              <MenuItem
                key={flag.name}
                onClick={() => handleFlagSelect(flag.name)}
              >
                <Image src={flag.src} width={22} height={21} alt={flag.name} />
                <Typography sx={{ ml: 2, fontFamily: "DM Sans" }}>
                  {flag.name}
                </Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
        <FeedCardComponent selectedCountry={selectedCountry} />
        <Box
          sx={{
            background: "inherit",
            gap: "40px",
            justifyContent: "flex-start",
            display: "flex",
            padding: "1rem 10px",
            width: "100%",
            alignItems: "center",
          }}
        >
          <Image src="/cube2.svg" alt="" width={135} height={176} />
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                fontWeight: 700,
                fontFamily: "DM Sans",
                fontSize: "18px",
              }}
            >
              Stay Upto Date
              <br />
              with the Latest
              <br />
              Market feeds
            </Box>
          </Box>
        </Box>
      </DollarFeeds>
    </DefaultLayout>
  );
};

export default withAuth(index);
