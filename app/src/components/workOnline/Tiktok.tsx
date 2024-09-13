import React, { useState } from "react";
import DefaultLayout from "../layouts";
import { Box,styled } from "@mui/material";
import { useRouter } from "next/router";


const TikTokPlayer: React.FC = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push('/Earn/home'); 
  };

  return (
    <DefaultLayout>
      <Box
        sx={{
          display: "flex",
          width: "100%",
          marginTop: "2rem",
          flexDirection: "column",
          gap: "1rem"
        }}
      >
        <EarnLink onClick={handleClick}>
          <img src="/tikito.svg" alt="earn" />
        </EarnLink>
        <iframe
          height="300"
          width="100%"
          src="https://www.tiktok.com/player/v1/7363759583677992198?&music_info=1&description=1"
          allow="fullscreen"
          title="TikTok Video"
          style={{ borderRadius: "10px" }}
        ></iframe>

        <iframe
          height="300"
          width="100%"
          src="https://www.tiktok.com/player/v1/7376716858164071712?&music_info=1&description=1"
          allow="fullscreen"
          title="TikTok Video"
          style={{ borderRadius: "10px" }}
        ></iframe>
      </Box>
    </DefaultLayout>
  );
};

export default TikTokPlayer;

const EarnLink = styled(Box)(() => ({
  position:"absolute",
  top:"240px",
  right:"0px",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  width: "100px",
  borderRadius: "30px 0px 0px 30px",
  padding:"7px",
  background: "#D6FC3E",
  zIndex: 1000,
  cursor: "pointer",
}));


