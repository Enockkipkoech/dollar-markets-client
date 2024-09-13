import React, { useEffect, useState } from "react";
import {
  CardProfile,
  CardSubSection,
  CardValue,
  GraphData,
  GraphRate,
  GraphValue,
  GraphValues,
  ProBox,
  ProBtn,
  ProCard,
  ProContainer,
  ProSubTitle,
  ProTitle,
  ProWrapper,
  RateCard,
  TopCard,
  TraderValueTitle,
} from "@/styles/proTaders-styles";
import {
  Box,
  CardActions,
  CardContent,
  Collapse,
  IconButton,
  ListItemText,
  Menu,
  MenuItem,
  Skeleton,
  styled,
  Typography,
  useTheme,
} from "@mui/material";
import DefaultLayout from "@/components/layouts";
import { useRouter } from "next/navigation";
import { useQuery } from "@apollo/client";
import CopyTraderModal from "@/components/modals/copyTraderModal";
import Cookies from "js-cookie";
import OtpModal from "@/components/modals/otpModal";
import { IconButtonProps } from "@mui/material/IconButton";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { SHILLER_QUERY } from "@/queries/payment";
import { RandomAvatar } from "react-random-avatars";
import { IShiller } from "@/queries/copy-trade";
import { formattedNumber } from "@/utils";
import Image from "next/image";
import Detailed from "./detailed";
import withAuth from "@/wraps/withAuth";
import HeaderContent from "./headerContent";
import CopySteps from "./copySteps";

interface TraderData {
  name: string;
  followers: string;
  followersChange: string;
  followersChangePercent: string;
  roi7days: string;
  roi90days: string;
  maxDrawdown30days: string;
  aum: string;
  profileImage: string;
  arrowImage: string;
  graphImage: string;
}

const traderData: TraderData[] = [
  {
    name: "GVR",
    followers: "2.6k",
    followersChange: "18%",
    followersChangePercent: "18%",
    roi7days: "+97.5%",
    roi90days: "+46.5%",
    maxDrawdown30days: "$ 42,134",
    aum: "76,634.00 USD",
    profileImage: "/TraderF.avif",
    arrowImage: "/UpChevron.svg",
    graphImage: "/Graph.png",
  },
  {
    name: "Hendrik",
    followers: "529",
    followersChange: "13%",
    followersChangePercent: "13%",
    roi7days: "+200.2%",
    roi90days: "+75.8%",
    maxDrawdown30days: "$ 30,967",
    aum: "52,430.00 USD",
    profileImage: "/TraderD.avif",
    arrowImage: "/UpChevron.svg",
    graphImage: "/Graph.png",
  },
  {
    name: "Severin",
    followers: "921",
    followersChange: "15%",
    followersChangePercent: "23%",
    roi7days: "+98.2%",
    roi90days: "+46.5%",
    maxDrawdown30days: "$ 12,998",
    aum: "63,200.00 USD",
    profileImage: "/TraderA.avif",
    arrowImage: "/UpChevron.svg",
    graphImage: "/Graph.png",
  },
  {
    name: "Daniel",
    followers: "1.1k",
    followersChange: "10%",
    followersChangePercent: "9%",
    roi7days: "+179.5%",
    roi90days: "+54.5%",
    maxDrawdown30days: "$ 62,134",
    aum: "70,150.00 USD",
    profileImage: "/Trader3.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/Graph.png",
  },
];

interface ExpandMoreProps extends IconButtonProps {
  expand: boolean;
}

const ExpandMore = styled((props: ExpandMoreProps) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

const ProTraders = () => {
  const [walletBalance, setWalletBalance] = useState<number | null>(null);
  const [isCopyTraderModalOpen, setIsCopyTraderModalOpen] = useState(false);
  const [copyTradingAmount, setCopyTradingAmount] = useState<string>("");
  const [isTraderCopied, setIsTraderCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");
  const [traderToCopy, setTraderToCopy] = useState(null);
  const [selectedDay, setSelectedDay] = useState<string>("7 Days");
  const [selectedMetric, setSelectedMetric] = useState<string>("ROI");
  const theme = useTheme();

  const daysOfWeek = ["7 Days", "14 Days", "30 Days", "90 Days"];
  const metrics = [
    "AUM",
    "ROI",
    "PNL",
    "Copiers",
    "Copier PNL",
    "Sharpe Ratio",
  ];

  const [anchorElDays, setAnchorElDays] = useState<null | HTMLElement>(null);
  const [anchorElMetrics, setAnchorElMetrics] = useState<null | HTMLElement>(
    null
  );

  const handleDayClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElDays(event.currentTarget);
  };

  const handleMetricClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElMetrics(event.currentTarget);
  };

  const handleDaySelect = (day: string) => {
    setSelectedDay(day);
    setAnchorElDays(null);
  };

  const handleMetricSelect = (metric: string) => {
    setSelectedMetric(metric);
    setAnchorElMetrics(null);
  };

  const {
    loading: tradesLoading,
    error: tradesError,
    data: tradesData,
    refetch: refetchTrades,
  } = useQuery<{ shillers: IShiller[] }>(SHILLER_QUERY, {
    variables: {},
  });

  useEffect(() => {
    if (tradesLoading) {
      console.log("Loading trades...");
    } else if (tradesError) {
      console.error("Error fetching trades:", tradesError);
    } else if (tradesData) {
      console.log("Fetched trades data:", tradesData.shillers);
    }
  }, [tradesLoading, tradesError, tradesData]);

  const router = useRouter();

  const user_id = Cookies.get("token");

  const [expanded, setExpanded] = useState<boolean[]>(
    new Array(traderData.length).fill(false)
  );

  const handleExpandClick = (index: number) => {
    const newExpanded = [...expanded];
    newExpanded[index] = !newExpanded[index];
    setExpanded(newExpanded);
  };

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const handleCopyClick = (trader) => {
    if (!user_id) {
      setTraderToCopy(trader);
      setOpen(true);
      return;
    }

    router.push({
      pathname: "/copytrading/tradeSingle",
      query: {
        trader: JSON.stringify(trader),
        maxDrawdown30days: trader.maxDrawdown30days,
      },
    } as any);
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <DefaultLayout>
      <ProContainer>
        {/* <TopContent /> */}
        <HeaderContent />
        <ProWrapper sx={{ marginTop: "1rem" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              [theme.breakpoints.down("sm")]: {
                flexDirection: "column",
                gap: "12px",
              },
            }}
          >
            <ProTitle>Pro Traders</ProTitle>
            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                alignItems: "center",
                [theme.breakpoints.down("sm")]: {
                  justifyContent: "left",
                  alignItems: "left",
                  gap: "12px",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: 400,
                  fontSize: "13px",
                  color: "#575B66",
                }}
              >
                Filters
              </Typography>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <Box
                  onClick={handleDayClick}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    background: "#1C1C21",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    alignContent: "center",
                    alignItems: "center",
                    gap: "5px",
                    width: "90px",
                    cursor: "pointer",
                  }}
                >
                  <Image src="/Filter.svg" height={8} width={12} alt="" />
                  <Typography
                    sx={{ color: "#575B66", fontWeight: 400, fontSize: "13px" }}
                  >
                    {selectedDay}
                  </Typography>
                </Box>
                <Menu
                  anchorEl={anchorElDays}
                  open={Boolean(anchorElDays)}
                  onClose={() => setAnchorElDays(null)}
                  sx={{
                    "& .MuiPaper-root": {
                      backgroundColor: "#1C1C21",
                      boxShadow: theme.shadows[3],
                      borderRadius: "14px",
                      padding: "5px 2rem 0 0",
                    },
                  }}
                >
                  {daysOfWeek.map((day) => (
                    <MenuItem
                      key={day}
                      onClick={() => handleDaySelect(day)}
                      sx={{
                        padding: "5px 10px",
                        [theme.breakpoints.down("sm")]: {
                          padding: "2px 10px",
                        },
                      }}
                    >
                      <ListItemText>
                        <Typography
                          sx={{
                            fontFamily: "DM Sans",
                            color: "#575B66",
                            fontWeight: 400,
                            fontSize: "12px",
                            "&:hover": {
                              color: "#fff",
                            },
                          }}
                        >
                          {day}
                        </Typography>
                      </ListItemText>
                    </MenuItem>
                  ))}
                </Menu>
                <Box
                  onClick={handleMetricClick}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    background: "#1C1C21",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    alignContent: "center",
                    alignItems: "center",
                    gap: "5px",
                    width: "80px",
                    cursor: "pointer",
                  }}
                >
                  <Image src="/Filter.svg" height={8} width={12} alt="" />
                  <Typography
                    sx={{ color: "#575B66", fontWeight: 400, fontSize: "13px" }}
                  >
                    {selectedMetric}
                  </Typography>
                </Box>
                <Menu
                  anchorEl={anchorElMetrics}
                  open={Boolean(anchorElMetrics)}
                  onClose={() => setAnchorElMetrics(null)}
                  sx={{
                    "& .MuiPaper-root": {
                      backgroundColor: "#1C1C21",
                      boxShadow: theme.shadows[3],
                      borderRadius: "14px",
                      padding: "5px 2rem 0 0",
                    },
                  }}
                >
                  {metrics.map((metric) => (
                    <MenuItem
                      key={metric}
                      onClick={() => handleMetricSelect(metric)}
                      sx={{
                        padding: "5px 10px",
                        [theme.breakpoints.down("sm")]: {
                          padding: "2px 10px",
                        },
                      }}
                    >
                      <ListItemText>
                        <Typography
                          sx={{
                            fontFamily: "DM Sans",
                            color: "#575B66",
                            fontWeight: 400,
                            fontSize: "12px",
                            "&:hover": {
                              color: "#fff",
                            },
                          }}
                        >
                          {metric}
                        </Typography>
                      </ListItemText>
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
            </Box>
          </Box>
          {loading
            ? Array.from(new Array(4)).map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    borderRadius: "10px",
                    padding: "10px 16px",
                    backgroundColor: "#1f1f1f",
                    marginBottom: "1rem",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      gap: "10px",
                      width: "100%",
                      alignItems: "center",
                    }}
                  >
                    <Skeleton variant="circular" width={80} height={60} />
                    <Box
                      sx={{
                        display: "flex",
                        width: "100%",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          width: "100%",
                          gap: "1px",
                          justifyContent: "center",
                          flexDirection: "column",
                        }}
                      >
                        <Skeleton variant="text" width="40px" height={20} />
                        <Skeleton variant="text" width="40px" height={15} />
                      </Box>
                      <Skeleton variant="text" width="170px" height={70} />
                    </Box>
                  </Box>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Skeleton
                      variant="rectangular"
                      width="30%"
                      height={60}
                      sx={{ borderRadius: "8px", margin: "1rem 0 10px 0" }}
                    />
                    <Skeleton
                      variant="rectangular"
                      width="30%"
                      height={60}
                      sx={{ borderRadius: "8px", margin: "1rem 0 10px 0" }}
                    />
                    <Skeleton
                      variant="rectangular"
                      width="30%"
                      height={60}
                      sx={{ borderRadius: "8px", margin: "1rem 0 10px 0" }}
                    />
                  </Box>

                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={40}
                    sx={{ borderRadius: "8px", marginBottom: "10px" }}
                  />
                </Box>
              ))
            : tradesData?.shillers?.map((trader, index) => (
                <ProBox key={index}>
                  <ProCard>
                    <TopCard>
                      <Box
                        sx={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <CardProfile>
                          <RandomAvatar size={45} name={trader.name!} />
                        </CardProfile>
                        <CardSubSection>
                          <ProSubTitle
                            sx={{
                              textTransform: "capitalize",
                              maxWidth: "120px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {trader.name}
                          </ProSubTitle>
                          <CardValue>
                            <Box
                              sx={{ color: "#575B66", fontFamily: "DM Sans" }}
                            >
                              {trader.tradeCount!}&#xa0;Followers
                            </Box>{" "}
                          </CardValue>
                        </CardSubSection>
                      </Box>
                      <ProBtn
                        onClick={() => handleCopyClick(trader)}
                        sx={{
                          color: "#000",
                          background: "#D6FC3E",
                          cursor: "pointer",
                          padding: "8px 2rem",
                        }}
                      >
                        Copy
                      </ProBtn>
                    </TopCard>

                    <RateCard>
                      <GraphData>
                        <GraphRate
                          sx={{
                            display: "flex",
                            fontWeight: 700,
                            fontSize: "16px",
                            padding: "2px 3px",
                            color: "#28A470",
                            fontFamily: "DM Sans",
                            alignItems: "flex-start",
                          }}
                        >
                          <GraphValues>
                            <GraphValue>Win Rate</GraphValue>
                          </GraphValues>
                          <Box
                            sx={{
                              color: "#28A470",
                              fontWeight: 700,
                              fontSize: "22px",
                              padding: "2px 3px",
                              fontFamily: "DM Sans",
                              lineHeight: "36px",
                            }}
                          >
                            {formattedNumber(
                              Number(trader.winPercentage! || 0)
                            )}
                            %
                          </Box>
                        </GraphRate>
                        <Box>
                          <Image
                            src="/Graph.png"
                            height={46}
                            width={147}
                            alt=""
                          />
                        </Box>
                      </GraphData>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "10px 0 14px 0",
                        }}
                      >
                        <Box sx={{ width: "100px" }}>
                          <GraphRate>
                            <GraphValues>
                              <TraderValueTitle>
                                Total Vol. Traded
                              </TraderValueTitle>
                            </GraphValues>
                            <Box
                              sx={{
                                display: "flex",
                                fontWeight: 700,
                                fontSize: "14px",
                                padding: "2px 3px",
                                color: "#28A470",
                                fontFamily: "DM Sans",
                              }}
                            >
                              $&nbsp;
                              {formattedNumber(Number(trader.avgVolume! || 0))}
                            </Box>
                          </GraphRate>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            maxWidth: "130px",
                            alignItems: "center",
                            textAlign: "center",
                          }}
                        >
                          <GraphRate>
                            <GraphValues>
                              <TraderValueTitle>
                                Total Copiers PNL
                              </TraderValueTitle>
                            </GraphValues>
                            <Box
                              sx={{
                                display: "flex",
                                fontWeight: 700,
                                fontSize: "14px",
                                padding: "2px 0",
                                color: "#28A470",
                                fontFamily: "DM Sans",
                                alignItems: "center",
                                textAlign: "center",
                                justifyContent: "center",
                              }}
                            >
                              $&nbsp;23,400
                            </Box>
                          </GraphRate>
                        </Box>
                        <Box>
                          <GraphRate
                            sx={{
                              display: "flex",
                              alignItems: "flex-end",
                              width: "100px",
                              textAlign: "center",
                            }}
                          >
                            <GraphValues>
                              <TraderValueTitle>Max Drawdown</TraderValueTitle>
                            </GraphValues>
                            <Box
                              sx={{
                                display: "flex",
                                fontWeight: 700,
                                fontSize: "14px",
                                padding: "2px",
                                color: "#D91F26",
                                fontFamily: "DM Sans",
                                alignItems: "flex-end",
                              }}
                            >
                              3%
                            </Box>
                          </GraphRate>
                        </Box>
                      </Box>
                    </RateCard>
                  </ProCard>
                  <Box
                    sx={{
                      color: "#575B66",
                      background: "#232329",
                      margin: "10px",
                      borderRadius: "10px",
                    }}
                    onClick={() => handleExpandClick(index)}
                  >
                    <CardActions
                      disableSpacing
                      sx={{
                        padding: "2px 4px 0 14px",
                        backgroundColor: expanded[index]
                          ? "#2C2D33"
                          : "#23242A",
                        transition: "background-color 0.6s ease-in-out",
                        borderRadius: "10px",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "DM Sans",
                          fontWeight: 400,
                          fontSize: "12px",
                        }}
                      >
                        See More
                      </Typography>
                      <ExpandMore
                        expand={expanded[index]}
                        aria-expanded={expanded[index]}
                      >
                        <ExpandMoreIcon />
                      </ExpandMore>
                    </CardActions>
                    <Collapse in={expanded[index]} timeout="auto" unmountOnExit>
                      <CardContent
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "1rem",
                        }}
                      >
                        <GraphData>
                          <GraphRate
                            sx={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#28A470",
                              fontFamily: "DM Sans",
                              alignItems: "flex-start",
                            }}
                          >
                            <GraphValues>
                              <GraphValue>No. of Trades</GraphValue>
                            </GraphValues>
                            <Box
                              sx={{
                                color: "#fff",
                                fontWeight: 700,
                                fontSize: "16px",
                                fontFamily: "DM Sans",
                              }}
                            >
                              {trader.tradeCount!}
                            </Box>
                          </GraphRate>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>Average Vol.</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "16px",
                                  padding: "2px 3px",
                                  color: "#fff",
                                  fontFamily: "DM Sans",
                                  alignItems: "flex-end",
                                }}
                              >
                                $
                                {formattedNumber(
                                  Number(trader.avgVolume! || 0)
                                )}
                              </Box>
                            </GraphRate>
                          </Box>
                        </GraphData>
                        <GraphData>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>PNL Wins</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  padding: "2px",
                                  color: "#28A470",
                                  fontFamily: "DM Sans",
                                  alignItems: "flex-end",
                                }}
                              >
                                ${formattedNumber(Number(trader.pnlWin! || 0))}
                              </Box>
                            </GraphRate>
                          </Box>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>PNL Loss</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  color: "#E73F3F",
                                  fontFamily: "DM Sans",
                                  justifyContent: "flex-end",
                                }}
                              >
                                {formattedNumber(Number(trader.pnlLoss! || 0))}
                              </Box>
                            </GraphRate>
                          </Box>
                        </GraphData>
                        <GraphData>
                          <GraphRate
                            sx={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#28A470",
                              fontFamily: "DM Sans",
                              alignItems: "flex-start",
                            }}
                          >
                            <GraphValues>
                              <GraphValue>Average Profit</GraphValue>
                            </GraphValues>
                            <Box
                              sx={{
                                color: "#28A470",
                                fontWeight: 700,
                                fontSize: "12px",
                                fontFamily: "DM Sans",
                              }}
                            >
                              ${formattedNumber(Number(trader.avgProfit! || 0))}
                            </Box>
                          </GraphRate>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>Average Loss</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  color: "#E73F3F",
                                  fontFamily: "DM Sans",
                                  justifyContent: "flex-end",
                                }}
                              >
                                {formattedNumber(Number(trader.avgLoss! || 0))}
                              </Box>
                            </GraphRate>
                          </Box>
                        </GraphData>
                        <GraphData>
                          <GraphRate
                            sx={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#28A470",
                              fontFamily: "DM Sans",
                              alignItems: "flex-start",
                            }}
                          >
                            <GraphValues>
                              <GraphValue>Max Profit</GraphValue>
                            </GraphValues>
                            <Box
                              sx={{
                                color: "#28A470",
                                fontWeight: 700,
                                fontSize: "12px",
                                fontFamily: "DM Sans",
                              }}
                            >
                              ${formattedNumber(Number(trader.maxProfit! || 0))}
                            </Box>
                          </GraphRate>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>Max Loss</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  color: "#E73F3F",
                                  fontFamily: "DM Sans",
                                  justifyContent: "flex-end",
                                }}
                              >
                                {formattedNumber(Number(trader.maxLoss! || 0))}
                              </Box>
                            </GraphRate>
                          </Box>
                        </GraphData>
                        <GraphData>
                          <GraphRate
                            sx={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#28A470",
                              fontFamily: "DM Sans",
                              alignItems: "flex-start",
                            }}
                          >
                            <GraphValues>
                              <GraphValue>No. of Wins</GraphValue>
                            </GraphValues>
                            <Box
                              sx={{
                                color: "#28A470",
                                fontWeight: 700,
                                fontSize: "12px",
                                fontFamily: "DM Sans",
                              }}
                            >
                              {Number(trader.winCount! || 0)}
                            </Box>
                          </GraphRate>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>No. of Loss</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  color: "#E73F3F",
                                  fontFamily: "DM Sans",
                                  justifyContent: "flex-end",
                                }}
                              >
                                {Number(trader.lossCount! || 0)}
                              </Box>
                            </GraphRate>
                          </Box>
                        </GraphData>
                        <GraphData>
                          <GraphRate
                            sx={{
                              display: "flex",
                              fontWeight: 700,
                              fontSize: "16px",
                              color: "#28A470",
                              fontFamily: "DM Sans",
                              alignItems: "flex-start",
                            }}
                          >
                            <GraphValues>
                              <GraphValue>Percentage Win</GraphValue>
                            </GraphValues>
                            <Box
                              sx={{
                                color: "#28A470",
                                fontWeight: 700,
                                fontSize: "12px",
                                fontFamily: "DM Sans",
                              }}
                            >
                              {formattedNumber(
                                Number(trader.winPercentage! || 0)
                              )}
                              %
                            </Box>
                          </GraphRate>
                          <Box>
                            <GraphRate
                              sx={{
                                display: "flex",
                                color: "#28A470",
                                fontFamily: "DM Sans",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                              }}
                            >
                              <GraphValues>
                                <GraphValue>Gross PNL</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  padding: "2px 3px",
                                  color: "#28A470",
                                  fontFamily: "DM Sans",
                                  alignItems: "flex-end",
                                }}
                              >
                                {formattedNumber(Number(trader.gross! || 0))}
                              </Box>
                            </GraphRate>
                          </Box>
                          <Box>
                            <GraphRate>
                              <GraphValues>
                                <GraphValue>Win/Loss Ratio</GraphValue>
                              </GraphValues>
                              <Box
                                sx={{
                                  display: "flex",
                                  fontWeight: 700,
                                  fontSize: "12px",
                                  padding: "2px 3px",
                                  color: "#28A470",
                                  fontFamily: "DM Sans",
                                  justifyContent: "flex-end",
                                }}
                              >
                                {formattedNumber(Number(trader.winRate! || 0))}
                              </Box>
                            </GraphRate>
                          </Box>
                        </GraphData>
                      </CardContent>
                    </Collapse>
                  </Box>
                </ProBox>
              ))}
        </ProWrapper>
      </ProContainer>
      <CopyTraderModal
        isCopyTraderModalOpen={isCopyTraderModalOpen}
        onClose={() => setIsCopyTraderModalOpen(false)}
        onOpen={() => setIsCopyTraderModalOpen(true)}
        copyTradingAmount={copyTradingAmount}
        setCopyTradingAmount={setCopyTradingAmount}
        setIsTraderCopied={setIsTraderCopied}
      />
      <OtpModal
        isOtpModalOpen={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        OtpValue={OtpValue}
        setOtpValue={setOtpValue}
        ButtonTitle="Continue"
      />
      <Box>
        <CopySteps />
        <Detailed />
      </Box>
    </DefaultLayout>
  );
};

export default withAuth(ProTraders);
