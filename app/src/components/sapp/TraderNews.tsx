import React, { useState } from "react";
import {
  BtnJoin,
  SquadTitle,
  SquadsContainer,
  StateCard,
  StateCardHeader,
  TraderCards,
} from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import AddReactionIcon from "@mui/icons-material/AddReaction";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import {
  CustomDialog,
  CustomDialogActions,
  CustomDialogContent,
  CustomDialogTitle,
  SelectedEmoji,
  StatsCard,
  TypeNum,
} from "@/styles/sapp-styles/miniApp-styles";
import {
  InstapaperIcon,
  InstapaperShareButton,
  TelegramIcon,
  TelegramShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import ReactPlayer from "react-player";
import AddIcon from "@mui/icons-material/Add";
// import { Emoji, EmojiStyle } from 'emoji-picker-react';
// import "react-emoji-picker/dist/index.css";

// Define a type or interface for Emoji
interface Emoji {
  emoji: string;
  count: number;
}

// Define a type for the content of each card
interface CardContent {
  imageUrl?: string;
  videoUrl?: string;
  text?: string;
  name: string;
  username: string;
  time: string;
  unorderedItems?: string[];
  verifyImageUrl?: string;
}

// Define props for the component
interface TraderNewsProps {
  title?: string;
  cards: CardContent[];
}

const TraderNews: React.FC<TraderNewsProps> = ({ title, cards }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(23);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  // State to manage selected emojis and their counts
  const [selectedEmojis, setSelectedEmojis] = useState<Emoji[]>([]);
  const urlToShare = "https://dollarapp.me/"; // The URL you want to share
  const twitterInviteUrl = "https://twitter.com/messages/compose?recipient_id="; // Replace with the actual Twitter invite URL
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [followed, setFollowed] = useState<boolean[]>(cards.map(() => false));

  const router = useRouter();

  const toggleFollow = (index: number) => {
    setFollowed((prevFollowed) => {
      const newFollowed = [...prevFollowed];
      newFollowed[index] = !newFollowed[index];
      return newFollowed;
    });
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleMenuItemClick = (index: number) => {
    setSelectedIndex(index);
    handleClose();
  };

  // Function to handle adding a new emoji
  const handleAddEmoji = (emoji: string) => {
    const index = selectedEmojis.findIndex((item) => item.emoji === emoji);

    if (index !== -1) {
      // If emoji already exists, update the count
      const updatedEmojis = [...selectedEmojis];
      updatedEmojis[index].count++;
      setSelectedEmojis(updatedEmojis);
    } else {
      // If emoji doesn't exist, add it with count 1
      setSelectedEmojis([...selectedEmojis, { emoji: emoji, count: 1 }]);
    }
  };

  // Function to handle emoji selection from picker
  const handleEmojiSelect = (emoji: string) => {
    handleAddEmoji(emoji);
  };

  const handleShareClick = () => {
    setOpenShareDialog(true);
    handleMenuItemClick(1);
  };

  const handleShareDialogClose = () => {
    setOpenShareDialog(false);
  };

  return (
    <SquadsContainer>
      {title && <SquadTitle>{title}</SquadTitle>}
      <TraderCards sx={{ gap: "1.5rem", background: "none" }}>
        {cards.map((card, index) => (
          <StateCard
            key={index}
            sx={{
              background: "#18181C",
            }}
          >
            <StateCardHeader>
              <Box
                sx={{ display: "flex", gap: "15px" }}
                onClick={() => router.push("/copytrading/profile")}
              >
                <div
                  style={{
                    borderRadius: "50%",
                    overflow: "hidden",
                    width: 50,
                    height: 50,
                  }}
                >
                  <Image
                    src="/traderProfile.jpg"
                    height={50}
                    width={50}
                    alt=""
                  />
                </div>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Box
                    sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "15px",
                        fontFamily: "Montserrat",
                      }}
                    >
                      {card.name}
                    </Typography>
                    {card.verifyImageUrl && (
                      <Image
                        src={card.verifyImageUrl}
                        height={15}
                        width={15}
                        alt="Verified"
                      />
                    )}
                    <span
                      style={{
                        color: "#575B66",
                        fontWeight: 400,
                        fontFamily: "Montserrat",
                        fontSize: "12px",
                      }}
                    >
                      &#xb7;&#xa0;{card.time}
                    </span>
                  </Box>
                  <Typography
                    sx={{
                      color: "#575B66",
                      fontWeight: 500,
                      fontFamily: "Montserrat",
                      fontSize: "12px",
                    }}
                  >
                    @{card.username}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  border: followed[index] ? "none" : "1px solid #fff",
                  borderRadius: "8px",
                  padding: "5px 15px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: "12px",
                  cursor: "pointer",
                  backgroundColor: followed[index] ? "#FFFF00" : "transparent",
                  color: followed[index] ? "#000000" : "#fff",
                  width: "88px",
                }}
                onClick={() => toggleFollow(index)}
              >
                {followed[index] ? (
                  <>Followed </>
                ) : (
                  <>
                    Follow <AddIcon sx={{ height: 12, marginLeft: "5px" }} />
                  </>
                )}
              </Box>
            </StateCardHeader>
            <Box
              sx={{
                width: "100%",
                maxWidth: "100vw",
                position: "relative",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                }}
              >
                {card.imageUrl ? (
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      paddingBottom: "36.25%",
                    }}
                  >
                    <Image
                      src={card.imageUrl}
                      alt=""
                      layout="fill"
                      objectFit="cover"
                      style={{ borderRadius: "10px" }}
                    />
                  </Box>
                ) : card.videoUrl ? (
                  <Box sx={{ position: "relative", width: "100%" }}>
                    <ReactPlayer
                      url={card.videoUrl}
                      width="100%"
                      playing
                      loop
                      controls
                    />
                  </Box>
                ) : null}
              </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              {card.text ? (
                <Box
                  sx={{
                    fontWeight: 400,
                    fontSize: "12px",
                    fontFamily: "Montserrat",
                    color: "#fff",
                    padding: "3px 0",
                  }}
                >
                  {card.text}
                </Box>
              ) : (
                card.unorderedItems && (
                  <ul>
                    {card.unorderedItems.map((item, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          fontWeight: 400,
                          fontSize: "12px",
                          fontFamily: "Montserrat",
                          color: "#fff",
                          padding: "3px 0",
                        }}
                      >
                        {" "}
                        {item}
                      </Box>
                    ))}
                  </ul>
                )
              )}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <StatsCard>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <AddReactionIcon
                      sx={{ height: 19, width: 20, cursor: "pointer" }}
                    />
                  </Box>
                  <SelectedEmoji>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "2px",
                      }}
                    >
                      <Image src="/Fire.svg" height={16} width={16} alt="" />{" "}
                      <TypeNum>7</TypeNum>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "2px",
                      }}
                    >
                      <Image src="/Toast.svg" height={16} width={16} alt="" />{" "}
                      <TypeNum>23</TypeNum>
                    </Box>
                  </SelectedEmoji>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "3px",
                    }}
                  >
                    <RemoveRedEyeIcon
                      sx={{ height: 20, width: 20, cursor: "pointer" }}
                    />
                    <TypeNum>12</TypeNum>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "3px",
                    }}
                    onClick={handleShareClick}
                  >
                    <Image src="/ShareIcon.svg" height={17} width={17} alt="" />
                    <TypeNum>3</TypeNum>
                  </Box>

                  <CustomDialog
                    open={openShareDialog}
                    onClose={handleShareDialogClose}
                  >
                    <CustomDialogTitle>Share</CustomDialogTitle>
                    <CustomDialogContent>
                      <TwitterShareButton url={urlToShare}>
                        <TwitterIcon size={32} round />
                      </TwitterShareButton>
                      <WhatsappShareButton url={urlToShare}>
                        <WhatsappIcon size={32} round />
                      </WhatsappShareButton>
                      <InstapaperShareButton url={urlToShare}>
                        <InstapaperIcon size={32} round />
                      </InstapaperShareButton>
                      <TelegramShareButton url={urlToShare}>
                        <TelegramIcon size={32} round />
                      </TelegramShareButton>
                    </CustomDialogContent>
                    <CustomDialogActions>
                      <BtnJoin
                        sx={{
                          background: "#000",
                          color: "#fff",
                          padding: "1rem 3rem",
                          fontSize: "14px",
                          borderRadius: "10px",
                        }}
                        onClick={handleShareDialogClose}
                      >
                        Close
                      </BtnJoin>
                    </CustomDialogActions>
                  </CustomDialog>
                </StatsCard>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Image src="/Notify.svg" height={20} width={20} alt="" />
                </Box>
              </Box>
            </Box>
          </StateCard>
        ))}
      </TraderCards>
    </SquadsContainer>
  );
};

export default TraderNews;
