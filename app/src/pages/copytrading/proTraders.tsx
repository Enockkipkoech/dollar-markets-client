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
    followers: "2.6k Followers",
    followersChange: "18%",
    followersChangePercent: "18%",
    roi7days: "+97.5%",
    roi90days: "+46.5%",
    maxDrawdown30days: "-36.5%",
    aum: "76,634.00 USD",
    profileImage: "/Box5.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "TraderX",
    followers: "1.2k Followers",
    followersChange: "12%",
    followersChangePercent: "12%",
    roi7days: "+50.2%",
    roi90days: "+22.3%",
    maxDrawdown30days: "-20.1%",
    aum: "52,430.00 USD",
    profileImage: "/Box5.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "Jane Doe",
    followers: "3.4k Followers",
    followersChange: "15%",
    followersChangePercent: "15%",
    roi7days: "+82.4%",
    roi90days: "+30.5%",
    maxDrawdown30days: "-28.7%",
    aum: "63,200.00 USD",
    profileImage: "/Box5.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "John Smith",
    followers: "2.0k Followers",
    followersChange: "10%",
    followersChangePercent: "10%",
    roi7days: "+65.3%",
    roi90days: "+40.2%",
    maxDrawdown30days: "-18.5%",
    aum: "70,150.00 USD",
    profileImage: "/Box5.png",
    arrowImage: "/UpChevron.svg",
    graphImage: "/TraderGraph.svg",
  },
  {
    name: "Alice Cooper",
    followers: "1.8k Followers",
    followersChange: "8%",
    followersChangePercent: "8%",
    roi7days: "+78.9%",
    roi90days: "+35.1%",
    maxDrawdown30days: "-25.4%",
    aum: "60,800.00 USD",
    profileImage: "/Box5.png",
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
  
    const handleCopyClick = (isLoggedIn: boolean) => {
      if (!isLoggedIn) {
        setIsCopyTraderModalOpen(true);
      } else if (walletBalance !== null && walletBalance <= 0) {
        router.push("/wallet");
      } else {
        router.push("/copytrading/tradeSingle");
      }
    };

  return (
    <DefaultLayout>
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
                      />
                    </CardProfile>
                    <CardSubSection>
                      <ProSubTitle>{trader.name}</ProSubTitle>
                      <CardValue>
                        <Box>{trader.followersChangePercent}</Box>{" "}
                        <CardRate>
                          <Image
                            src={trader.arrowImage}
                            height={5}
                            width={5}
                            alt="arrow"
                          />
                          &#xa0; {trader.followersChangePercent}
                        </CardRate>
                      </CardValue>
                    </CardSubSection>
                  </Box>
                  <ProBtn onClick={() => handleCopyClick(true)}>Copy</ProBtn>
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
                          fontSize: "10px",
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
                          fontSize: "10px",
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
                          fontSize: "10px",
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
                          fontSize: "10px",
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
    </DefaultLayout>
  );
};

export default ProTraders;
