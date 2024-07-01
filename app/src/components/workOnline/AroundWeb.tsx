import React, { useState, useRef, useEffect } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import NewsCollection from "./newsCollection";

const AroundWeb = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Play the video when the component mounts
    videoRef.current?.play();
  }, []);

  const togglePlayPause = () => {
    if (isPlaying) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="flex-start"
      gap="1px"
    >
      <Box
        position="relative"
        width="320px"
        height="240px"
        borderRadius="5px"
        overflow="hidden"
        onMouseEnter={() => videoRef.current?.play()}
        onMouseLeave={() => {
          videoRef.current?.pause();
          setIsPlaying(false);
        }}
        sx={{
          "& video": {
            width: "100%",
            height: "100%",
            transition: "transform 0.3s ease",
          },
          "&:hover video": {
            transform: "scale(1.05)",
          },
          "&:hover .playPauseButton": {
            display: "flex",
          },
        }}
      >
        <video ref={videoRef} preload="none">
          <source src="/blog.mp4" type="video/mp4" />
          <track
            src="/blog.vtt"
            kind="subtitles"
            srcLang="en"
            label="English"
          />
          Your browser does not support the video tag.
        </video>
        <IconButton
          className="playPauseButton"
          onClick={togglePlayPause}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF",
            color: "#0C0F15",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            zIndex: 5,
          }}
        >
          {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
        </IconButton>
      </Box>
      <NewsCollection />
    </Box>
  );
};

export default AroundWeb;
