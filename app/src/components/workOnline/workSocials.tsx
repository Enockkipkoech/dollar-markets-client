import React, { useState } from "react";
import { Box, ClickAwayListener } from "@mui/material";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatIcon from "@mui/icons-material/Chat";
import ShareIcon from "@mui/icons-material/Share";

interface WorkSocialsProps {
  initialLikeCount?: number;
  initialMessageCount?: number;
  initialShareCount?: number;
  iconSize?: number;
  fontSize?: number;
  fontFamily?: string;
}

const WorkSocials: React.FC<WorkSocialsProps> = ({
  initialLikeCount = 0,
  initialMessageCount = 0,
  initialShareCount = 0,
  iconSize = 20,
  fontSize = 13,
  fontFamily = "Montserrat",
}) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [showMessageInput, setShowMessageInput] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleLikeClick = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleMessageClick = () => {
    setShowMessageInput(!showMessageInput);
  };

  const handleShareClick = () => {
    setShowShareMenu(!showShareMenu);
  };

  const handleClickAway = () => {
    setShowShareMenu(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "7px",
        fontFamily: fontFamily,
        fontSize: `${fontSize}px`,
      }}
    >
      <Box
        onClick={handleLikeClick}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: liked ? "red" : "#fff",
          cursor: "pointer",
          fontSize: `${iconSize}px`,
        }}
      >
        <FavoriteIcon style={{ fontSize: iconSize }} />
        <span
          style={{
            color: "#fff",
            fontSize: `${fontSize}px`,
            paddingLeft: "2px",
          }}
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
          color: "#fff",
          fontSize: `${iconSize}px`,
        }}
      >
        <ChatIcon style={{ fontSize: iconSize }} />
        <span
          style={{
            color: "#fff",
            fontSize: `${fontSize}px`,
            paddingLeft: "2px",
          }}
        >
          {initialMessageCount}
        </span>
      </Box>

      <ClickAwayListener onClickAway={handleClickAway}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            color: "#fff",
            fontSize: `${iconSize}px`,
            position: "relative",
          }}
        >
          <ShareIcon
            style={{ fontSize: iconSize }}
            onClick={handleShareClick}
          />
          <span
            style={{
              color: "#fff",
              fontSize: `${fontSize}px`,
              paddingLeft: "2px",
            }}
          >
            {initialShareCount}
          </span>
          {showShareMenu && (
            <Box
              sx={{
                position: "absolute",
                top: "30px",
                left: "0",
                background: "#fff",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                borderRadius: "5px",
                padding: "10px",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  gap: "5px",
                  color: "#25D366",
                }}
                onClick={() =>
                  window.open("https://wa.me/?text=Check%20this%20out!")
                }
              >
                <FaWhatsapp size={iconSize} />
                <span style={{ fontSize: `${fontSize}px` }}>WhatsApp</span>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  gap: "5px",
                  color: "#E1306C",
                }}
                onClick={() => window.open("https://www.instagram.com")}
              >
                <FaInstagram size={iconSize} />
                <span style={{ fontSize: `${fontSize}px` }}>Instagram</span>
              </Box>
            </Box>
          )}
        </Box>
      </ClickAwayListener>
    </Box>
  );
};

export default WorkSocials;
