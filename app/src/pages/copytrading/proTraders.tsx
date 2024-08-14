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
} from "@/styles/proTaders-styles";
import {
  Box,
  CardActions,
  CardContent,
  Collapse,
  IconButton,
  styled,
  Typography,
} from "@mui/material";
import DefaultLayout from "@/components/layouts";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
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
import TopContent from "./topContent";
import Detailed from "./detailed";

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
  const [copyTradingAmount, setCopyTradingAmount] = useState<string>(""); // Changed to string
  const [isTraderCopied, setIsTraderCopied] = useState(false);
  const [selectLeverage, setLeverage] = useState("");
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");
  const [traderToCopy, setTraderToCopy] = useState(null);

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

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  useEffect(() => {
    if (wallet && wallet.fiatWallet) {
      setWalletBalance(wallet.fiatWallet.balance);
    }
  }, [wallet]);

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
    // if (walletBalance !== null && walletBalance <= 0) {
    //   toast.error("Insufficient Balance. Please Top up");
    //   router.push("/wallet");
    // } else {
    //   router.push({
    //     pathname: "/copytrading/tradeSingle",
    //     query: {
    //       trader: JSON.stringify(trader),
    //       maxDrawdown30days: trader.maxDrawdown30days,
    //     },
    //   } as any);
    // }
  };

  const handleOtpSubmit = () => {
    setOpen(false);
    if (walletBalance !== null && walletBalance <= 0) {
      router.push("/wallet");
    } else {
      router.push({
        pathname: "/copytrading/tradeSingle",
        query: { trader: JSON.stringify(traderToCopy) },
      } as any);
    }
  };

  return (
    <DefaultLayout>
      <ProContainer>
        <TopContent />
        <ProWrapper sx={{ marginTop: "2rem" }}>
          <ProTitle>Our Pro Traders</ProTitle>
          {tradesData?.shillers?.map((trader, index) => (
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
                      <RandomAvatar size={60} name={trader.name!} />
                      {/* <Image
                        src={"/DMlogo.svg"}
                        height={70}
                        width={70}
                        alt="profile"
                        loading="lazy"
                      /> */}
                    </CardProfile>
                    <CardSubSection>
                      <ProSubTitle sx={{ textTransform: "capitalize" }}>
                        {trader.name}
                      </ProSubTitle>
                      <CardValue>
                        <Box sx={{ color: "#575B66", fontFamily: "DM Sans" }}>
                          {trader.tradeCount!}&#xa0;Followers
                        </Box>{" "}
                      </CardValue>
                    </CardSubSection>
                  </Box>
                  <ProBtn
                    onClick={() => handleCopyClick(trader)}
                    sx={{ color: "#000", background: "#D6FC3E", cursor: "pointer" }}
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
                          fontSize: "16px",
                          padding: "2px 3px",
                          fontFamily: "DM Sans",
                        }}
                      >
                        {formattedNumber(Number(trader.winPercentage! || 0))}%
                      </Box>
                    </GraphRate>
                    <Box>
                      <Image src="/Graph.png" height={31} width={97} alt="" />
                    </Box>
                    <Box>
                      <GraphRate>
                        <GraphValues>
                          <GraphValue>Total Vol. Traded</GraphValue>
                        </GraphValues>
                        <Box
                          sx={{
                            display: "flex",
                            fontWeight: 700,
                            fontSize: "16px",
                            padding: "2px 3px",
                            color: "#28A470",
                            fontFamily: "DM Sans",
                            textAlign: "right",
                            alignItems: "flex-end",
                          }}
                        >
                          {formattedNumber(Number(trader.avgVolume! || 0))}
                        </Box>
                      </GraphRate>
                    </Box>
                  </GraphData>
                </RateCard>
              </ProCard>
              <Box
                sx={{
                  color: "#575B66",
                  background: "#232329",
                  margin: "10px",
                  borderRadius: "10px",
                }}
              >
                <CardActions
                  disableSpacing
                  sx={{
                    padding: "2px 4px 0 14px",
                    backgroundColor: expanded[index] ? "#2C2D33" : "#23242A",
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
                    onClick={() => handleExpandClick(index)}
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
                            {formattedNumber(Number(trader.avgVolume! || 0))}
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
                            {formattedNumber(Number(trader.pnlWin! || 0))}
                          </Box>
                        </GraphRate>
                      </Box>
                      <GraphRate
                        sx={{
                          display: "flex",
                          fontWeight: 700,
                          fontSize: "16px",
                          color: "#28A470",
                          fontFamily: "DM Sans",
                          padding: "0 2px"
                        }}
                      >
                        <GraphValues>
                          <GraphValue>PNL Loss</GraphValue>
                        </GraphValues>
                        <Box
                          sx={{
                            color: "#E73F3F",
                            fontWeight: 700,
                            fontSize: "12px",
                            fontFamily: "DM Sans",
                            padding: "0",
                          }}
                        >
                          {formattedNumber(Number(trader.pnlLoss! || 0))}
                        </Box>
                      </GraphRate>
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
                          {formattedNumber(Number(trader.avgProfit! || 0))}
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
                              padding: "2px 3px",
                              color: "#E73F3F",
                              fontFamily: "DM Sans",
                              alignItems: "flex-end",
                            }}
                          >
                            {formattedNumber(Number(trader.lossCount! || 0))}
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
                          {formattedNumber(Number(trader.maxProfit! || 0))}
                        </Box>
                      </GraphRate>
                      <GraphRate
                        sx={{
                          display: "flex",
                          fontWeight: 700,
                          fontSize: "16px",
                          color: "#28A470",
                          fontFamily: "DM Sans",
                        }}
                      >
                        <GraphValues>
                          <GraphValue>Max Loss</GraphValue>
                        </GraphValues>
                        <Box
                          sx={{
                            color: "#E73F3F",
                            fontWeight: 700,
                            fontSize: "12px",
                            fontFamily: "DM Sans",
                          }}
                        >
                          {formattedNumber(Number(trader.lossCount! || 0))}
                        </Box>
                      </GraphRate>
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
                          {formattedNumber(Number(trader.winCount! || 0))}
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
                              padding: "2px 3px",
                              color: "#E73F3F",
                              fontFamily: "DM Sans",
                            }}
                          >
                            {formattedNumber(Number(trader.lossCount! || 0))}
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
                          {formattedNumber(Number(trader.winPercentage! || 0))}%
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
                              alignItems: "flex-end",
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
        // onSubmit={handleOtpSubmit}
      />
      <Box>
        {/* <Box sx={{ display: "flex", flexDirection: "column", gap: "13px" }}>
          <Typography
            sx={{ fontWeight: 700, fontFamily: "DM Sans", fontSize: "1rem" }}
          >
            More Traders
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "2.2rem",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                background: "#18181C",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Image src="/Risk1.svg" height={20} width={20} alt="" />
              <Typography
                sx={{
                  fontWeight: 700,
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                }}
              >
                Medium Risk
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                background: "#18181C",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Image src="/Risk1.svg" height={20} width={20} alt="" />
              <Typography
                sx={{
                  fontWeight: 700,
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                }}
              >
                Medium Risk
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                background: "#18181C",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Image src="/Risk1.svg" height={20} width={20} alt="" />
              <Typography
                sx={{
                  fontWeight: 700,
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                }}
              >
                Medium Risk
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                background: "#18181C",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Image src="/Risk1.svg" height={20} width={20} alt="" />
              <Typography
                sx={{
                  fontWeight: 700,
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                }}
              >
                Low Risk
              </Typography>
            </Box>
          </Box>
        </Box> */}
        <Detailed />
      </Box>
    </DefaultLayout>
  );
};

export default ProTraders;
