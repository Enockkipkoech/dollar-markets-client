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
import { Box, Popover, Typography } from "@mui/material";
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
  TwitterShareButton,
  TelegramIcon,
  TelegramShareButton,
  TwitterIcon,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import ReactPlayer from "react-player";
import AddIcon from "@mui/icons-material/Add";
// import { Emoji, EmojiStyle } from 'emoji-picker-react';
// import "react-emoji-picker/dist/index.css";
import XIcon from "@mui/icons-material/X";

interface Emoji {
  src: any;
  alt: string;
  count: number;
}

interface CardContent {
  imageUrl?: string;
  videoUrl?: string;
  text?: string;
  name: string;
  username: string;
  time: string;
  unorderedItems?: string[];
  verifyImageUrl?: string;
  chart: string;
}

interface TraderNewsProps {
  title?: string;
  cards: CardContent[];
}

const emojiList = [
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.gif",
    alt: "🔥",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f44d/512.gif",
    alt: "👍",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/512.gif",
    alt: "😄",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f60d/512.gif",
    alt: "😍",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f973/512.gif",
    alt: "🥳",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f4a5/512.gif",
    alt: "💥",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif",
    alt: "🚀",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1faa9/512.gif",
    alt: "🪩",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f6a8/512.gif",
    alt: "🚨",
  },
];

const TraderNews: React.FC<TraderNewsProps> = ({ title, cards }) => {
  const [liked, setLiked] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedEmojis, setSelectedEmojis] = useState<Emoji[][]>(
    cards.map(() => [])
  );
  const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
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

  const handleEmojiSelect = (emoji: Emoji) => {
    if (selectedIndex === null) return;

    setSelectedEmojis((prevSelectedEmojis) => {
      const cardEmojis = prevSelectedEmojis[selectedIndex];
      const existingEmojiIndex = cardEmojis.findIndex(
        (item) => item.alt === emoji.alt
      );

      if (existingEmojiIndex !== -1) {
        const updatedEmojis = [...cardEmojis];
        updatedEmojis[existingEmojiIndex].count++;
        return prevSelectedEmojis.map((emojis, index) =>
          index === selectedIndex ? updatedEmojis : emojis
        );
      } else {
        const updatedEmojis = [...cardEmojis, { ...emoji, count: 1 }];
        return prevSelectedEmojis.map((emojis, index) =>
          index === selectedIndex ? updatedEmojis : emojis
        );
      }
    });

    setAnchorEl(null);
  };

  const handleRemoveEmoji = (cardIndex: number, emojiIndex: number) => {
    setSelectedEmojis((prevSelectedEmojis) => {
      const cardEmojis = [...prevSelectedEmojis[cardIndex]];
      cardEmojis.splice(emojiIndex, 1);
      return prevSelectedEmojis.map((emojis, index) =>
        index === cardIndex ? cardEmojis : emojis
      );
    });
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
                  <Image src={card.chart} height={50} width={50} alt="" />
                </div>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Box
                    sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "15px",
                        fontFamily: "DM Sans",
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
                        fontFamily: "DM Sans",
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
                      fontFamily: "DM Sans",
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
                    fontFamily: "DM Sans",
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
                          fontFamily: "DM Sans",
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
                      onClick={(
                        event: React.MouseEvent<SVGSVGElement, MouseEvent>
                      ) => {
                        const target: HTMLElement =
                          event.currentTarget as unknown as HTMLElement;
                        setSelectedIndex(index);
                        setAnchorEl(target);
                      }}
                    />
                  </Box>
                  <SelectedEmoji>
                    {selectedEmojis[index].map((emoji, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          cursor: "pointer",
                          padding: "3px",
                        }}
                        onClick={() => handleRemoveEmoji(index, idx)}
                      >
                        <img
                          src={emoji.src}
                          height={16}
                          width={16}
                          alt={emoji.alt}
                          style={{ borderRadius: "50%" }}
                        />
                        <TypeNum>{emoji.count}</TypeNum>
                      </Box>
                    ))}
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
                        <XIcon
                          sx={{
                            borderRadius: "50%",
                            transition: "transform 0.3s ease",
                            "&:hover": {
                              transform: "scale(1.2)",
                            },
                          }}
                        />
                      </TwitterShareButton>
                      <WhatsappShareButton url={urlToShare}>
                        <div className="icon-hover">
                          <WhatsappIcon size={32} round />
                        </div>
                      </WhatsappShareButton>
                      <TelegramShareButton url={urlToShare}>
                        <div className="icon-hover">
                          <TelegramIcon size={32} round />
                        </div>
                      </TelegramShareButton>
                    </CustomDialogContent>
                    <CustomDialogActions>
                      <BtnJoin
                        sx={{
                          background: "#D6FC3E",
                          color: "#131316",
                          padding: "10px 3rem",
                          fontSize: "14px",
                          borderRadius: "10px",
                          border: "none",
                          fontFamily: "DM Sans",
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
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Box
          sx={{
            display: "flex",
            borderRadius: "14px",
            gap: "7px",
            padding: "5px",
          }}
        >
          {emojiList.map((emoji: any, index: any) => (
            <Box
              key={index}
              onClick={() => handleEmojiSelect(emoji)}
              sx={{ cursor: "pointer" }}
            >
              <img src={emoji.src} alt={emoji.alt} width={24} height={24} />
            </Box>
          ))}
        </Box>
      </Popover>
    </SquadsContainer>
  );
};

export default TraderNews;
