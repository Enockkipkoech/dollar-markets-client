import React, { useEffect, useState } from "react";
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
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import {
  CustomDialog,
  CustomDialogActions,
  CustomDialogContent,
  CustomDialogTitle,
  StatsCard,
} from "@/styles/sapp-styles/miniApp-styles";
import {
  TwitterShareButton,
  TelegramIcon,
  TelegramShareButton,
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
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedEmojis, setSelectedEmojis] = useState<Emoji[][]>(
    cards.map(() => [])
  );
  const urlToShare = "https://dollarapp.me/"; // The URL you want to share
  const twitterInviteUrl = "https://twitter.com/messages/compose?recipient_id="; // Replace with the actual Twitter invite URL
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [followed, setFollowed] = useState<boolean[]>(cards.map(() => false));
  const [userReactions, setUserReactions] = useState<Record<number, Emoji[]>>(
    {}
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const router = useRouter();

  const handleClick = () => {
    setIsBookmarked(!isBookmarked);
  };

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

  useEffect(() => {
    const storedReactions = localStorage.getItem("userReactions");
    if (storedReactions) {
      setUserReactions(JSON.parse(storedReactions));
    }
  }, []);

  const handleEmojiSelect = async (emoji: Emoji) => {
    const currentReactions = userReactions[selectedIndex || 0] || [];
    const alreadyReacted = currentReactions.some(
      (reaction) => reaction.src === emoji.src
    );

    try {
      if (alreadyReacted) {
        const updatedReactions = currentReactions.filter(
          (reaction) => reaction.src !== emoji.src
        );

        setUserReactions((prevReactions) => {
          const newReactions = {
            ...prevReactions,
            [selectedIndex || 0]: updatedReactions,
          };
          localStorage.setItem("userReactions", JSON.stringify(newReactions));
          return newReactions;
        });
      } else {
        // Add the emoji to the current reactions
        const updatedReactions = [...currentReactions, emoji];

        setUserReactions((prevReactions) => {
          const newReactions = {
            ...prevReactions,
            [selectedIndex || 0]: updatedReactions,
          };
          localStorage.setItem("userReactions", JSON.stringify(newReactions));
          return newReactions;
        });
      }

      handleClose();
    } catch (error) {
      console.error("Error reacting to feed:", error);
    }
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
                sx={{ display: "flex", gap: "5px" }}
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
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        backgroundColor: "#212126",
                        borderRadius: "20px",
                        padding: "5px",
                      }}
                    >
                      <AddReactionIcon
                        sx={{
                          height: 23,
                          width: 24,
                          cursor: "pointer",
                          background: "#212126",
                          borderRadius: "50%",
                          padding: "3px",
                        }}
                        onClick={(
                          event: React.MouseEvent<SVGSVGElement, MouseEvent>
                        ) => {
                          const target =
                            event.currentTarget as unknown as HTMLElement;
                          setSelectedIndex(index);
                          setAnchorEl(target);
                        }}
                      />
                      {userReactions[index]?.length > 0 && (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            ml: 1,
                            gap: "5px",
                          }}
                        >
                          {userReactions[index].map((reaction, idx) => (
                            <Image
                              key={idx}
                              src={reaction.src}
                              alt={reaction.alt}
                              width={22}
                              height={22}
                              style={{
                                background: "#212126",
                                padding: "3px",
                                borderRadius: "50%",
                              }}
                            />
                          ))}
                        </Box>
                      )}
                    </Box>
                  </Box>
                  {/* <Box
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
                  </Box> */}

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
                    padding: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                  onClick={handleClick}
                >
                  {isBookmarked ? (
                    <BookmarkIcon sx={{ color: "#D6FC3E" }} />
                  ) : (
                    <BookmarkBorderIcon sx={{ color: "#9397A0" }} />
                  )}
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
