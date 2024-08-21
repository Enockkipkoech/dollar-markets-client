import React, { useEffect, useState } from "react";
import { Box, Popover, Skeleton } from "@mui/material";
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

const defaultEmojiList: Emoji[] = [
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
  const [emojiList, setEmojiList] = useState<Emoji[]>([]);
  const [showLoader, setShowLoader] = useState(true);
  const router = useRouter();

  // Fetch all feeds data
  const { data: feedData, loading } = useQuery(FETCH_FEED, {
    fetchPolicy: "cache-first",
  });

  const [feedsReaction] = useMutation(FEEDS_REACTION);
  const feedsData = feedData?.feeds;

  useEffect(() => {
    const storedEmojiList = localStorage.getItem("emojiList");
    if (storedEmojiList) {
      setEmojiList(JSON.parse(storedEmojiList));
    } else {
      setEmojiList(defaultEmojiList);
      localStorage.setItem("emojiList", JSON.stringify(defaultEmojiList));
    }
  }, []);

  useEffect(() => {
    const storedReactions = localStorage.getItem("userReactions");
    if (storedReactions) {
      setUserReactions(JSON.parse(storedReactions));
    }
  }, []);

  // Timeout to simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setAnchorEl(null);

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

        const updatedReactions = currentReactions.filter(
          (reaction) => reaction.reactionType !== emoji.reactionType
        );

        setUserReactions((prevReactions) => {
          const newReactions = {
            ...prevReactions,
            [selectedIndex]: updatedReactions,
          };
          localStorage.setItem("userReactions", JSON.stringify(newReactions));
          return newReactions;
        });
      } else {
        await feedsReaction({
          variables: {
            data: {
              feedId: selectedCard.id,
              reaction: emoji.reactionType,
            },
          },
        });

        const updatedReactions = [...currentReactions, emoji];

        setUserReactions((prevReactions) => {
          const newReactions = {
            ...prevReactions,
            [selectedIndex]: updatedReactions,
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

  //To be uncommented once redirect URLs to medium are provided from backend

  // const handleCardClick = (feedId: string) => {
  //   router.push(`/feeds/${feedId}`);
  // };

  return (
    <Box sx={{ display: "flex", gap: "2rem", flexDirection: "column" }}>
      {loading || showLoader
        ? Array.from(new Array(3)).map((_, index) => (
            <Box
              key={index}
              sx={{
                padding: "10px 9px",
                background: "#18181C",
                borderRadius: "10px",
              }}
            >
              <Skeleton
                variant="rectangular"
                sx={{
                  width: "100%",
                  height: "150px",
                  marginBottom: "1px",
                  borderRadius: "10px",
                }}
              />

              <Skeleton
                variant="text"
                sx={{
                  fontSize: "1rem",
                  width: "30%",
                  marginBottom: "1px",
                  height: "40px",
                }}
              />

              <Skeleton
                variant="text"
                sx={{
                  fontSize: "14px",
                  width: "95%",
                  marginBottom: "1px",
                  height: "40px",
                }}
              />

              <Skeleton
                variant="text"
                sx={{
                  fontSize: "14px",
                  width: "40%",
                  marginBottom: "1px",
                  height: "40px",
                }}
              />
            </Box>
          ))
        : feedsData?.map((card, index) => (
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
                // onClick={() => handleCardClick(card.id)}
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

              <Box sx={{ display: "flex", alignItems: "center" }}>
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
                        borderRadius: "5px",
                      }}
                    >
                      {emojiList.map((emoji, idx) => (
                        <Image
                          key={idx}
                          src={emoji.src}
                          alt={emoji.alt}
                          width={34}
                          height={34}
                          style={{
                            cursor: "pointer",
                            borderRadius: "50%",
                          }}
                          onClick={() => handleEmojiSelect(emoji)}
                        />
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
