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
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import DefaultLayout from "@/components/layouts";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { useRouter } from "next/navigation";
import { useQuery } from "@apollo/client";
import CopyTraderModal from "@/components/modals/copyTraderModal";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthProvider";
import Cookies from "js-cookie";
import OtpModal from "@/components/modals/otpModal";
import { BlueButton } from "@/styles/Buttons";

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
    graphImage: "/Graph.png",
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
    graphImage: "/Graph.png",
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
    graphImage: "/Graph.png",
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
    graphImage: "/Graph.png",
  },
];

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

  const router = useRouter();
  const { user } = useAuth();
  const user_id = Cookies.get("token");

  console.log("user_id", user_id);

  const {
    loading: walletLoading,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY);

  const handleLeverageChange = (event) => {
    setLeverage(event.target.value);
  };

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
      setOpen(true); // Open the OTP modal
      return;
    }

    if (walletBalance !== null && walletBalance <= 0) {
      router.push("/wallet");
    } else {
      router.push({
        pathname: "/copytrading/tradeSingle",
        query: { trader: JSON.stringify(trader) },
      } as any); // Ensure TypeScript understands this is a valid argument
    }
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
        <ProWrapper>
          <ProTitle>Our Pro Traders</ProTitle>
          {traderData.map((trader, index) => (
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
                        <Box sx={{ color: "#575B66" }}>
                          {trader.followers}&#xa0;Followers
                        </Box>{" "}
                      </CardValue>
                    </CardSubSection>
                  </Box>
                  <ProBtn onClick={() => handleCopyClick(trader)}>Copy</ProBtn>
                </TopCard>

                <RateCard>
                  <GraphData>
                    <GraphRate>
                      <GraphValues>
                        <GraphValue>ROI</GraphValue>
                        <FlexColumnItems>
                          <select
                            id="select-items"
                            value={selectLeverage}
                            onChange={handleLeverageChange}
                            style={{
                              fontSize: "12px",
                              borderRadius: "4px",
                              border: "none",
                              padding: "1px 0",
                              marginTop: "2px",
                              color: "#575B66",
                              lineHeight: "14px",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "flex-start",
                              background: "#232329",
                            }}
                          >
                            <option value="" disabled id="options">
                              90 days
                            </option>
                            <option value="1x" id="options">
                              1x
                            </option>
                            <option value="3x" id="options">
                              3x
                            </option>
                            <option value="5x" id="options">
                              5x
                            </option>
                          </select>
                        </FlexColumnItems>
                      </GraphValues>
                      <Box
                        sx={{
                          color: "#28A470",
                          fontWeight: 700,
                          fontSize: "16px",
                          padding: "2px 3px",
                        }}
                      >
                        {trader.roi7days}
                      </Box>
                    </GraphRate>
                    <Box>
                      <Image
                        src={trader.graphImage}
                        height={50}
                        width={170}
                        alt="graph"
                      />
                    </Box>
                  </GraphData>
                  <TraderStats>
                    <GraphRate>
                      <GraphValues>
                        <GraphValue>Max. Drawdown</GraphValue>
                        <FlexColumnItems>
                          <select
                            id="select-items"
                            value={selectLeverage}
                            onChange={handleLeverageChange}
                            style={{
                              fontSize: "12px",
                              borderRadius: "4px",
                              border: "none",
                              padding: "1px 0",
                              marginTop: "2px",
                              color: "#575B66",
                              lineHeight: "14px",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "flex-start",
                              background: "#232329",
                            }}
                          >
                            <option value="" disabled id="options">
                              30 days
                            </option>
                            <option value="1x" id="options">
                              1x
                            </option>
                            <option value="3x" id="options">
                              3x
                            </option>
                            <option value="5x" id="options">
                              5x
                            </option>
                          </select>
                        </FlexColumnItems>
                      </GraphValues>
                      <Box
                        sx={{
                          fontWeight: 700,
                          fontSize: "12px",
                          padding: "2px 3px",
                          color: "#E73F3F",
                        }}
                      >
                        {trader.maxDrawdown30days}
                      </Box>
                    </GraphRate>
                    <GraphRate>
                      <GraphValues>
                        <GraphValue>Assets Managed</GraphValue>
                      </GraphValues>
                      <Box
                        sx={{
                          color: "#28A470",
                          fontWeight: 700,
                          fontSize: "12px",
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
    </DefaultLayout>
  );
};

export default ProTraders;
