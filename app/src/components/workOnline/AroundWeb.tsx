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
    sx={{
      position: "relative",
      paddingTop: "56.25%",
      height: 0,
      overflow: "hidden",
      backgroundColor: "#000",
      borderRadius: 2,
      marginTop: 4,
    }}
  >
    <iframe
      src="https://www.youtube.com/embed/9Enl-t3S1kM?start=14"
      title="YouTube video"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        border: 0,
      }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </Box>
  );
};

export default AroundWeb;
