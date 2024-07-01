import React, { useEffect, useState } from "react";
import {
  CardProfile,
  CardRate,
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
  TraderStats,
} from "@/styles/proTaders-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import DefaultLayout from "@/components/layouts";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { useRouter } from "next/navigation";
import { useQuery } from "@apollo/client";
import CopyTraderModal from "@/components/modals/copyTraderModal";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";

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
    maxDrawdown30days: "-3.11%",
    aum: "76,634.00 USD",
    profileImage: "/Trader1.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "Hendrik",
    followers: "529",
    followersChange: "13%",
    followersChangePercent: "13%",
    roi7days: "+200.2%",
    roi90days: "+75.8%",
    maxDrawdown30days: "-5.09%",
    aum: "52,430.00 USD",
    profileImage: "/Trader2.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "Severin",
    followers: "921",
    followersChange: "15%",
    followersChangePercent: "23%",
    roi7days: "+98.2%",
    roi90days: "+46.5%",
    maxDrawdown30days: "-3.87%",
    aum: "63,200.00 USD",
    profileImage: "/Trader3.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "Daniel",
    followers: "1.1k",
    followersChange: "10%",
    followersChangePercent: "9%",
    roi7days: "+179.5%",
    roi90days: "+54.5%",
    maxDrawdown30days: "-6.44%",
    aum: "70,150.00 USD",
    profileImage: "/Trader4.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
];

const ProTraders = () => {
  const [walletBalance, setWalletBalance] = useState<number | null>(null);
  const [isCopyTraderModalOpen, setIsCopyTraderModalOpen] = useState(false);
  const [copyTradingAmount, setCopyTradingAmount] = useState<string>(""); // Changed to string
  const [isTraderCopied, setIsTraderCopied] = useState(false);

  const router = useRouter();

  const {
    loading: walletLoading,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY);

  useEffect(() => {
    if (wallet && wallet.fiatWallet) {
      setWalletBalance(wallet.fiatWallet.balance);
    }
  }, [wallet]);

  const handleCopyClick = (trader: TraderData) => {
    if (walletBalance !== null && walletBalance <= 0) {
      router.push("/wallet");
    } else {
      router.push({
        pathname: "/copytrading/tradeSingle",
        query: { trader: JSON.stringify(trader) },
      } as any);
    }
  };

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
        <ProContainer>
          <ProWrapper>
            <ProTitle>Our Pro Traders</ProTitle>
            {traderData.map((trader, index) => (
              <ProBox key={index}>
                <ProCard>
                  <TopCard>
                    <Box
                      sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                    >
                      <CardProfile>
                        <Image
                          src={trader.profileImage}
                          height={50}
                          width={50}
                          alt="profile"
                          loading="lazy"
                        />
                      </CardProfile>
                      <CardSubSection>
                        <ProSubTitle>{trader.name}</ProSubTitle>
                        <CardValue>
                          <Box sx={{ color: "#575B66"}}>{trader.followers}&#xa0;Followers</Box>{" "}
                          {/* <CardRate>
                            <Image
                              src={trader.arrowImage}
                              height={5}
                              width={5}
                              alt="arrow"
                            />
                            &#xa0; {trader.followersChangePercent}
                          </CardRate> */}
                        </CardValue>
                      </CardSubSection>
                    </Box>
                    <ProBtn onClick={() => handleCopyClick(trader)}>
                      Copy
                    </ProBtn>
                  </TopCard>
                  <Box sx={{ width: "100%", margin: "10px 0" }}>
                    <hr
                      style={{
                        margin: 0,
                        border: "none",
                        borderTop: "0.5px solid #DCD9CE",
                      }}
                    />
                  </Box>
                  <RateCard>
                    <GraphData>
                      <GraphRate>
                        <GraphValues>
                          <GraphValue>ROI</GraphValue>
                          <CardRate>7 days</CardRate>
                        </GraphValues>
                        <Box
                          sx={{
                            color: "#16930C",
                            fontWeight: 600,
                            fontSize: "11px",
                            padding: "2px 3px",
                          }}
                        >
                          {trader.roi7days}
                        </Box>
                      </GraphRate>
                      <Box>
                        <Image
                          src={trader.graphImage}
                          height={40}
                          width={100}
                          alt="graph"
                        />
                      </Box>
                    </GraphData>
                    <TraderStats>
                      <GraphRate>
                        <GraphValues>
                          <GraphValue>ROI</GraphValue>
                          <CardRate>90 days</CardRate>
                        </GraphValues>
                        <Box
                          sx={{
                            color: "#16930C",
                            fontWeight: 600,
                            fontSize: "11px",
                            padding: "2px 3px",
                          }}
                        >
                          {trader.roi90days}
                        </Box>
                      </GraphRate>
                      <GraphRate>
                        <GraphValues>
                          <GraphValue>Max. Drawdown</GraphValue>
                          <CardRate sx={{ color: "red" }}>30 days</CardRate>
                        </GraphValues>
                        <Box
                          sx={{
                            fontWeight: 600,
                            fontSize: "11px",
                            padding: "2px 3px",
                            color: "red",
                          }}
                        >
                          {trader.maxDrawdown30days}
                        </Box>
                      </GraphRate>
                      <GraphRate>
                        <GraphValues>
                          <GraphValue>AUM</GraphValue>
                        </GraphValues>
                        <Box
                          sx={{
                            color: "#16930C",
                            fontWeight: 600,
                            fontSize: "11px",
                            padding: "2px 3px",
                          }}
                        >
                          {trader.aum}
                        </Box>
                      </GraphRate>
                    </TraderStats>
                  </RateCard>
                </ProCard>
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
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default ProTraders;
