import React, { useState } from "react";
import { Box, Popover } from "@mui/material";
import Image from "next/image";
import AddReactionIcon from "@mui/icons-material/AddReaction";
import { StatsCard } from "@/styles/sapp-styles/miniApp-styles";
import { FEEDS_REACTION, FETCH_FEED } from "@/queries/feeds";
import { useMutation, useQuery } from "@apollo/client";
import { useRouter } from "next/router";

interface Emoji {
  src: string;
  alt: string;
  reactionType: string;
}

const emojiList: Emoji[] = [
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f44d/512.gif",
    alt: "👍",
    reactionType: "Like",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f44e/512.gif",
    alt: "👎",
    reactionType: "Dislike",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f60d/512.gif",
    alt: "😍",
    reactionType: "Love",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/512.gif",
    alt: "😄",
    reactionType: "Haha",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f973/512.gif",
    alt: "🥳",
    reactionType: "Wow",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f614/512.gif",
    alt: "😢",
    reactionType: "Sad",
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f621/512.gif",
    alt: "😡",
    reactionType: "Angry",
  },
];

const FeedCardComponent = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [userReactions, setUserReactions] = useState<Record<number, Emoji[]>>(
    {}
  );
  const router = useRouter();

  // Fetch all feeds data
  const { data: feedData } = useQuery(FETCH_FEED);

  console.log("feedData", feedData);

  const [feedsReaction] = useMutation(FEEDS_REACTION);

  const feedsData = feedData?.feeds;

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleEmojiSelect = async (emoji: Emoji) => {
    if (selectedIndex === null || !feedsData) return;

    const selectedCard = feedsData[selectedIndex];
    const currentReactions = userReactions[selectedIndex] || [];
    const alreadyReacted = currentReactions.some(
      (reaction) => reaction.reactionType === emoji.reactionType
    );

    try {
      if (alreadyReacted) {
        await feedsReaction({
          variables: {
            data: {
              feedId: selectedCard.id,
              reaction: emoji.reactionType,
            },
          },
        });

        setUserReactions((prevReactions) => ({
          ...prevReactions,
          [selectedIndex]: currentReactions.filter(
            (reaction) => reaction.reactionType !== emoji.reactionType
          ),
        }));
      } else {
        await feedsReaction({
          variables: {
            data: {
              feedId: selectedCard.id,
              reaction: emoji.reactionType,
            },
          },
        });

        setUserReactions((prevReactions) => ({
          ...prevReactions,
          [selectedIndex]: [...currentReactions, emoji],
        }));
      }

      handleClose();
    } catch (error) {
      console.error("Error reacting to feed:", error);
    }
  };

  const handleCardClick = (feedId: string) => {
    router.push(`/feeds/${feedId}`);
  };

  return (
    <Box sx={{ display: "flex", gap: "2rem", flexDirection: "column" }}>
      {feedsData?.map((card, index) => (
        <Box
          key={index}
          sx={{
            padding: "10px 9px",
            background: "#18181C",
            borderRadius: "10px",
          }}
        >
          <Box
            style={{ textDecoration: "none" }}
            onClick={() => handleCardClick(card.id)}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                paddingBottom: "55.25%",
              }}
            >
              <Image
                src={card?.photo}
                alt={card?.owner}
                layout="fill"
                objectFit="cover"
                style={{ borderRadius: "4px" }}
              />
            </Box>
            <Box
              sx={{
                fontWeight: 700,
                fontSize: "1rem",
                fontFamily: "DM Sans",
                color: "#fff",
                paddingTop: "1rem",
              }}
            >
              {card?.owner}
            </Box>
            <Box
              sx={{
                fontWeight: 400,
                fontSize: "14px",
                fontFamily: "DM Sans",
                color: "#fff",
                padding: "10px 2px 1rem 0",
              }}
            >
              {card?.title}
            </Box>
          </Box>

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
                  const target = event.currentTarget as unknown as HTMLElement;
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

            <StatsCard>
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
                    gap: "10px",
                    padding: "10px",
                    background: "#212126",
                    borderRadius: "8px",
                  }}
                >
                  {emojiList.map((emoji, index) => (
                    <Image
                      key={index}
                      src={emoji.src}
                      alt={emoji.alt}
                      width={30}
                      height={30}
                      style={{
                        cursor: "pointer",
                        background: "#212126",
                        padding: "3px",
                        borderRadius: "50%",
                      }}
                      onClick={() => handleEmojiSelect(emoji)}
                    />
                  ))}
                </Box>
              </Popover>
            </StatsCard>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              fontStyle: "italic",
              color: "gray",
              textAlign: "right",
              paddingTop: "5px",
            }}
          >
            <a href={card?.creator} style={{ color: "gray" }}>
              Source
            </a>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default FeedCardComponent;
