import React, { useState } from "react";
import { Box, Popover, IconButton } from "@mui/material";
import Image from "next/image";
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
  TelegramIcon,
  TelegramShareButton,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import { BtnJoin } from "@/styles/sapp-styles/traderHeader-styles";

interface Emoji {
  src: string;
  alt: string;
  count: number;
}

const emojiList: Emoji[] = [
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.gif",
    alt: "🔥",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f44d/512.gif",
    alt: "👍",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/512.gif",
    alt: "😄",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f60d/512.gif",
    alt: "😍",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f973/512.gif",
    alt: "🥳",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f4a5/512.gif",
    alt: "💥",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif",
    alt: "🚀",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1faa9/512.gif",
    alt: "🪩",
    count: 0,
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f6a8/512.gif",
    alt: "🚨",
    count: 0,
  },
];

const cards = [
  {
    text: "By the look of things, #Bitcoin may regain its ATH early July before breaking it. Fingers crossed",
    chart: "/TraderC.avif",
  },
  {
    text: "Watch this interesting video about Bitcoin trends",
    chart: "/TraderE.avif",
  },
];

const FeedCardComponent = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const urlToShare = "https://dollarapp.me/";
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [selectedEmojis, setSelectedEmojis] = useState<Emoji[][]>(
    cards.map(() => [])
  );
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [followed, setFollowed] = useState<boolean[]>(cards.map(() => false));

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

  const handleShareClick = () => {
    setOpenShareDialog(true);
    handleMenuItemClick(1);
  };

  const handleShareDialogClose = () => {
    setOpenShareDialog(false);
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
        return prevSelectedEmojis.map((emojis, idx) =>
          idx === selectedIndex ? updatedEmojis : emojis
        );
      } else {
        const updatedEmojis = [...cardEmojis, { ...emoji, count: 1 }];
        return prevSelectedEmojis.map((emojis, idx) =>
          idx === selectedIndex ? updatedEmojis : emojis
        );
      }
    });

    setAnchorEl(null);
  };

  const handleRemoveEmoji = (cardIndex: number, emojiIndex: number) => {
    setSelectedEmojis((prevSelectedEmojis) => {
      const cardEmojis = [...prevSelectedEmojis[cardIndex]];
      cardEmojis.splice(emojiIndex, 1);
      return prevSelectedEmojis.map((emojis, idx) =>
        idx === cardIndex ? cardEmojis : emojis
      );
    });
  };

  return (
    <Box sx={{ display: "flex", gap: "2rem", flexDirection: "column" }}>
      {cards.map((card, index) => (
        <Box
          key={index}
          sx={{
            padding: "10px 9px",
            background: "#18181C",
            borderRadius: "10px",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              paddingBottom: "40.25%",
            }}
          >
            <Image
              src={card.chart}
              alt={card.text}
              layout="fill"
              objectFit="cover"
              style={{ borderRadius: "4px" }}
            />
          </Box>
          <Box
            sx={{
              fontWeight: 400,
              fontSize: "14px",
              fontFamily: "DM Sans",
              color: "#fff",
              padding: "1rem 2px",
            }}
          >
            {card.text}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: "1rem",
            }}
          >
            <StatsCard>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <AddReactionIcon
                  sx={{ height: 19, width: 20, cursor: "pointer" }}
                  onClick={(
                    event: React.MouseEvent<SVGSVGElement, MouseEvent>
                  ) => {
                    const target =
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
                    <TelegramIcon size={32} round />
                  </TwitterShareButton>
                  <WhatsappShareButton url={urlToShare}>
                    <WhatsappIcon size={32} round />
                  </WhatsappShareButton>
                  <TelegramShareButton url={urlToShare}>
                    <TelegramIcon size={32} round />
                  </TelegramShareButton>
                </CustomDialogContent>
                <CustomDialogActions>
                  <BtnJoin
                    sx={{
                      background: "#D6FC3E",
                      color: "#131316",
                      padding: "10px 3rem",
                      fontSize: "14px",
                      fontWeight: 700,
                      width: "100%",
                      "&:hover": {
                        background: "#D6FC3E",
                      },
                    }}
                    onClick={handleShareDialogClose}
                  >
                    Close
                  </BtnJoin>
                </CustomDialogActions>
              </CustomDialog>

              <Popover
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "center",
                }}
                transformOrigin={{
                  vertical: "bottom",
                  horizontal: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: "3px",
                    padding: "10px",
                  }}
                >
                  {emojiList.map((emoji) => (
                    <IconButton
                      key={emoji.alt}
                      onClick={() => handleEmojiSelect(emoji)}
                    >
                      <img
                        src={emoji.src}
                        height={28}
                        width={28}
                        alt={emoji.alt}
                      />
                    </IconButton>
                  ))}
                </Box>
              </Popover>
            </StatsCard>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default FeedCardComponent;
