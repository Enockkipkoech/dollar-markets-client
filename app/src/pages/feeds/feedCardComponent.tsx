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

interface FeedCardComponentProps {
  selectedCountry: string;
}

const FeedData = {
  Rwanda: [
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/08/Kagame_Widodo-700x375.jpg",
      title:
        "Rwanda Gear Up for 2nd Indonesia-Africa Forum with President Kagame Leading Delegation",
      link: "https://rwandadispatch.com/rwanda-gear-up-for-2nd-indonesia-africa-forum-with-president-kagame-leading-delegation/",
      owner:
        "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png",
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/08/BRD-bond-700x375.jpg",
      title: "BRD Unveils Second Sustainability Bond to Fuel Rwanda’s Growth",
      link: "https://rwandadispatch.com/brd-unveils-second-sustainability-bond-to-fuel-rwandas-growth/",
      owner:
        "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png",
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/08/Remittances-to-africa-700x375.jpg",
      title:
        "High Remittance Costs Challenge Sub-Saharan Africa’s Economic Growth",
      link: "https://rwandadispatch.com/high-remittance-costs-challenge-sub-saharan-africas-economic-growth/",
      owner:
        "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png",
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/08/ddec98e4-c66f-4e0a-a994-fdfb307b1cd9-860x745.jpeg",
      title:
        "Rwanda Offers Low-Risk, High-Reward Investment Opportunities, Says Indian-Origin Business Leader",
      link: "https://taarifa.rw/rwanda-offers-low-risk-high-reward-investment-opportunities-says-indian-origin-business-leader/#google_vignette",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png",
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/08/drc-airline-860x435.jpeg",
      title: "Congo Airways Risks Losing License and IATA Approval",
      link: "https://taarifa.rw/congo-airways-risks-losing-license-and-iata-approval/",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png",
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/20/thumbs/1200x700/56922.jpg",
      title:
        "Africa’s inaugural AI summit brings 1000 global leaders to Kigali",
      link: "https://www.newtimes.co.rw/article/19367/news/technology/africas-inaugural-ai-summit-brings-1000-global-leaders-to-kigali",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png",
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/10/thumbs/1200x700/55906.jpg",
      title: "The impact of Rwanda’s youth tech entrepreneurs",
      link: "https://www.newtimes.co.rw/article/19080/news/technology/the-impact-of-rwandas-youth-tech-entrepreneurs",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png",
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/24/thumbs/1200x700/57336.jpg",
      title: "BRD returns to the market to raise Rwf30bn",
      link: "https://www.newtimes.co.rw/article/19499/news/business/brd-returns-to-the-market-to-raise-rwf30bn",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png",
    },
  ],
  Kenya: [
    {
      photo:
        "https://lh3.googleusercontent.com/ZW0lOI_7vtIaD6FjzG7BSHiQqdibuK-68mQLZRwhwFBwrkksoQSQLaUCrzWY2xjARbbopWUQSK09xduQK17mnkfbPlsV=s512",
      title:
        "Gen Z protests eroded Sh53 billion at NSE in three months – report",
      link: "https://www.the-star.co.ke/business/kenya/2024-08-22-gen-z-protests-eroded-sh53-billion-at-nse-in-three-months-report/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/79a98c80d1923552.webp?v=1",
      title:
        "Kenyans React after Safaricom Writes to Govt to Regulate Elon Musk's Starlink Internet",
      link: "https://www.tuko.co.ke/business-economy/technology/559882-kenyans-react-safaricom-writes-govt-regulate-elon-musks-starlink-internet/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/e45c60514e963061.webp?v=1",
      title:
        "CBK Unveils KSh 14 Billion Banknote Printing Deal, Names the New Money Maker",
      link: "https://www.tuko.co.ke/business-economy/money/559512-cbk-unveils-ksh-14b-banknote-printing-deal-names-money-maker/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo: "https://cdn.tuko.co.ke/images/1120/dfb1cf11d27d36ee.jpeg?v=1",
      title:
        "NCBA Explains How Bank Made KSh 9.8 Billion Profit Despite Economic Challenges, Approves Dividends ",
      link: "https://www.tuko.co.ke/business-economy/capital-market/559584-ncba-bank-explains-how-ksh-98-billion-profit-economic-challenges/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo:
        "https://lh3.googleusercontent.com/smQ9roSJBu59MDBgKvp8KdjI1SI6XMXG_blcF_pyKjZ7rqMqmxf0HU2Do9S1SIAdcL4md7BdFbTY0roZEtuyTBedle1Xhaff6XisNY_n=s750",
      title: "Kenya drives Google search for AI meaning and use",
      link: "https://www.the-star.co.ke/business/kenya/2024-08-22-kenya-drives-google-search-for-ai-meaning-and-use/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/1dsk9kpTURBXy9mYWRlY2Y0Nzg0OWZkMDE5NjhiZTdmZjY3MjgxY2M1Ny5wbmeSlQM4AM0DeM0B9JMFzQMWzQGu3gACoTAGoTEA",
      title:
        "Trends and predictions for coming years: What forex affiliate marketing has in store",
      link: "https://www.pulselive.co.ke/business/domestic/trends-and-predictions-for-coming-years-what-forex-affiliate-marketing-has-in-store/e2553rm",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/rzKk9kpTURBXy9iNDQ5YjYxMzRhYWUxYWY1ZjlhMjFjZGM2ZDJmMWNlMi5wbmeSlQMAA80EsM0Co5MFzQMWzQGu3gACoTAGoTEA",
      title: "Global economic factors influencing forex markets",
      link: "https://www.pulselive.co.ke/business/domestic/global-economic-factors-influencing-forex-markets/082enxt",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/Hu_k9kpTURBXy81MGZkYmVkZDk0NmJiYTBkMGNhOTgzOWVhZWNhOWU3My5wbmeSlQMAAM0DIM0BwpMFzQMWzQGu3gACoTAGoTEA",
      title:
        "Technical analysis modern methods and techniques in index trading",
      link: "https://www.pulselive.co.ke/business/domestic/technical-analysis-modern-methods-and-techniques-in-index-trading/3q9pq6l",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    },
  ],
  Burundi: [
    {
      photo:
        "https://www.reuters.com/resizer/v2/7XEVSD6CXBPCPNFYAVI6BCLJOY.jpg?auth=faa634784c780d9da821b01b109e73231e9201d63b9f3305cdf80bd86e463c4e&width=960",
      title: "Burundi forecast steep rise spending next fiscal year ",
      link: "https://www.reuters.com/markets/burundi-forecasts-steep-rise-spending-next-fiscal-year-2023-06-12/",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
    {
      photo:
        "https://images.pexels.com/photos/4734933/pexels-photo-4734933.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Unicef seeks  16 mln for mpox response in africa",
      link: "https://www.macaubusiness.com/unicef-seeks-16-5-mln-usd-for-mpox-response-in-africa/",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
    {
      photo:
        "https://i0.wp.com/disruptafrica.com/wp-content/uploads/2024/07/NALA.jpg?resize=768%2C419&ssl=1",
      title:
        "Tanzania-founded fintech NALA raises $40m to build cross-border payments for emerging markets",
      link: "https://disruptafrica.com/2024/07/11/tanzania-founded-fintech-nala-raises-40m-to-build-cross-border-payments-for-emerging-markets/",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
  ],
  Tanzania: [
    {
      photo:
        "https://media.istockphoto.com/id/664595972/photo/tanzanian-flag-with-lot-of-coins-isolated-on-black-background.jpg?b=1&s=612x612&w=0&k=20&c=mtVKbabwkhqq6wQPCUhKR16Od2U0Y1UuzwLY3pwv1hA=",
      title:
        "Tanzania Investment Centre registers 409 investment projects, eyes $8.5 billion in 2024",
      link: "https://www.thecitizen.co.tz/tanzania/news/business/tanzania-investment-centre-registers-409-investment-projects-eyes-8-5-billion-in-2024-4729966",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J5XJQZ4F9ZTW7EFWFKA723SN.webp",
      title: "China, Tanzania experts scanning blue economy",
      link: "https://www.ippmedia.com/the-guardian/news/local-news/read/china-tanzania-experts-scanning-blue-economy-2024-08-22-203926",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J5R4K60NG20HC5F6D1A1HMWG.webp",
      title: "Bank in drive to raise saving culture amongst Tanzanians",
      link: "https://www.ippmedia.com/the-guardian/business/read/bank-in-drive-to-raise-saving-culture-amongst-tanzanians-2024-08-20-175557",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J5MW89C34SQVXWZ71SY0FESS.webp",
      title: "Tanzania's current account deficit shrinks by 49.5pc",
      link: "https://www.ippmedia.com/the-guardian/business/read/tanzanias-current-account-deficit-shrinks-by-495pc-2024-08-19-113228",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J4K36X29AM9H7JNDM1GAPWZC.webp",
      title:
        "Bridging the gaps: Role of digital technology in strengthening healthcare provision in Tanzania",
      link: "https://www.ippmedia.com/the-guardian/features/read/bridging-the-gaps-role-of-digital-technology-in-strengthening-healthcare-provision-in-tanzania-2024-08-06-083952",
      owner:
        "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png",
    },
  ],
};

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

const FeedCardComponent: React.FC<FeedCardComponentProps> = ({
  selectedCountry,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [userReactions, setUserReactions] = useState<Record<number, Emoji[]>>(
    {}
  );
  const [emojiList, setEmojiList] = useState<Emoji[]>([]);
  const [showLoader, setShowLoader] = useState(true);
  const router = useRouter();

  const [feedsReaction] = useMutation(FEEDS_REACTION);
  console.log("reactions", feedsReaction);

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
    if (selectedIndex === null || !FeedData[selectedCountry]) return;

    const selectedCard = FeedData[selectedCountry][selectedIndex];

    console.log("selectedCard", selectedCard);

    const currentReactions = userReactions[selectedIndex] || [];

    console.log("currentReactions", currentReactions);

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

  const handleCardClick = (link: string) => {
    router.push(link);
  };

  const feedsToDisplay = FeedData[selectedCountry] || [];

  return (
    <Box sx={{ display: "flex", gap: "2rem", flexDirection: "column" }}>
      {showLoader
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
        : feedsToDisplay.map((card, index) => (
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
                onClick={() => handleCardClick(card.link)}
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
                {/* <Box
                  sx={{
                    paddingTop: "10px",
                  }}
                >
                  <Image
                    src={card?.owner}
                    alt={card?.owner}
                    height={30}
                    width={70}
                    style={{ borderRadius: "4px" }}
                  />
                </Box> */}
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

              {/* <Box sx={{ display: "flex", alignItems: "center" }}>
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
              </Box> */}
            </Box>
          ))}
    </Box>
  );
};

export default FeedCardComponent;
