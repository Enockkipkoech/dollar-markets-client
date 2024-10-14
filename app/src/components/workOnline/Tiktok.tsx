import React, { useState, useEffect, useRef } from "react";
import DefaultLayout from "../layouts";
import { Box, styled } from "@mui/material";
import { useRouter } from "next/router";

const TikTokPlayer: React.FC = () => {
  const [shuffledVideoIds, setShuffledVideoIds] = useState([]);
  const [visibleVideos, setVisibleVideos] = useState<string[]>([""]);
  const videoRefs = useRef<(HTMLIFrameElement | null)[]>([]);
  const router = useRouter();

  const videoIds = [
    "7227025696705613062",
    // "7376716858164071712",
    "7113920296851229957",
    "7280607833404542213",
    // "7402875503620869382",
    "7338393694275505414",
    "7401887354702580997",
    "7227025696705613062",
    "7377685224009780485",
    "7257079929764957445",
    "7317153579184295174",
    "7136203728020884741",
    "7240383196817263873"
    // "7269882324928515334",
    // "7332863942827461894",
    // "7323203022631226630",
    // "7373797579387161862",
    // "7380721535365205254",
    // "7408519729851256069",
    // "7382174975261740294",
    // "7119416360341441797",
    // "7376397074008476934",
    // "7331074604053679365",
    // "7384243643650936069",
    // "7299138325976222982",
    // "7171363954323721478",
    // "7136203728020884741",
    // "7310656857801084165",
    // "7190714718288497926"
  ];

  const shuffleArray = (array) => {
    let currentIndex = array.length,
      randomIndex;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex]
      ];
    }

    return array;
  };

  useEffect(() => {
    setShuffledVideoIds(shuffleArray([...videoIds]));
  }, []);


  const handleClick = () => {
    router.push("/Earn/home");
  };

  return (
    <DefaultLayout>
      <Box
        sx={{
          // position: "relative",
          display: "flex",
          width: "100%",
          marginTop: "2rem",
          flexDirection: "column",
          gap: "1rem",
          zIndex: 2
        }}
      >
        <EarnLink onClick={handleClick}>
          <img src="/tikito.svg" alt="earn" />
        </EarnLink>
        {shuffledVideoIds.map((id) => (
          <iframe
            key={id}
            height="550"
            width="100%"
            src={`https://www.tiktok.com/player/v1/${id}?&music_info=1&description=1`}
            allow="fullscreen"
            title="TikTok Video"
            style={{ borderRadius: "10px", outline: "none", border: "none" }}
          ></iframe>
        ))}

        {/* <iframe
          height="550"
          width="100%"
          src="https://www.tiktok.com/player/v1/7376716858164071712?&music_info=1&description=1"
          allow="fullscreen"
          title="TikTok Video"
          style={{ borderRadius: "10px", outline: "none", overflow: "hidden" }}
        ></iframe> */}
      </Box>
    </DefaultLayout>
  );
};

export default TikTokPlayer;

const EarnLink = styled(Box)(() => ({
  position: "fixed",
  top: "340px",
  right: "0px",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  width: "100px",
  borderRadius: "30px 0px 0px 30px",
  padding: "7px",
  background: "#D6FC3E",
  zIndex: 100,
  cursor: "pointer",
  "@media (min-width: 600px)": {
    left: "calc(50% + 95px)",
    tranform: "translateX(-50%)"
  }
}));
