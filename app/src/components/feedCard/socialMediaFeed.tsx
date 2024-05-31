import React, { useState } from "react";
import { Box } from "@mui/material";
import { CiHeart } from "react-icons/ci";
import { LuMessageCircle } from "react-icons/lu";
import { CiShare2 } from "react-icons/ci";

const SocialMediaFeed = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(23);
  const [showMessageInput, setShowMessageInput] = useState(false);

  const handleLikeClick = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleMessageClick = () => {
    setShowMessageInput(!showMessageInput);
  };

  const handleShareClick = () => {
    // Placeholder for share functionality
    alert("Share functionality to be implemented");
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "7px",
        fontFamily: "Montserrat",
        fontSize: "13px",
      }}
    >
      <Box
        onClick={handleLikeClick}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: liked ? "red" : "#707070",
          cursor: "pointer",
        }}
      >
        <CiHeart />{" "}
        <span
          style={{ color: "#707070", fontSize: "10px", paddingLeft: "2px" }}
        >
          {likeCount}
        </span>
      </Box>
      <Box
        onClick={handleMessageClick}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          color: "#707070",
        }}
      >
        <LuMessageCircle />{" "}
        <span
          style={{ color: "#707070", fontSize: "10px", paddingLeft: "2px" }}
        >
          12
        </span>
      </Box>
      {/* {showMessageInput && (
        <Box>
          <textarea placeholder="Write a message..."></textarea>
        </Box>
      )} */}
      <Box
        onClick={handleShareClick}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          color: "#707070",
        }}
      >
        <CiShare2 />{" "}
        <span
          style={{ color: "#707070", fontSize: "10px", paddingLeft: "2px" }}
        >
          32
        </span>
      </Box>
    </Box>
  );
};

export default SocialMediaFeed;
