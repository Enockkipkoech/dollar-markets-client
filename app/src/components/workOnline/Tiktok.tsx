import React, { useState } from "react";
import DefaultLayout from "../layouts";
import { Box,styled } from "@mui/material";
import { useRouter } from "next/router";


const TikTokPlayer: React.FC = () => {
  const router = useRouter();
  // const [isPlaying, setIsPlaying] = useState(false);

  // // Thumbnail image of the TikTok video
  // const thumbnailUrl =
  //   "https://www.tiktok.com/player/v1/6718335390845095173?&music_info=1&description=1"; // Example thumbnail URL

  // // https://www.tiktok.com/@officialbiglinda/video/7376716858164071712?q=hand%20work%20skills%20to%20earn%20money&t=1726143333508
  // // Function to handle play button click
  // const handlePlay = () => {
  //   setIsPlaying(true);
  // };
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


