import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import {
  Box,
  Button,
  Divider,
  LinearProgress,
  linearProgressClasses,
  styled,
} from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Bar,
  BarChart,
} from "recharts";
import { BlueButton, RedButton } from "@/styles/Buttons";
import { PnLIcon } from "../../../public/PnlIcon";
import CopyTraderModal from "@/components/modals/copyTraderModal";
import OptOutModal from "@/components/modals/optOutModal";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { useQuery } from "@apollo/client";
import { useRouter } from "next/navigation";

//custom image url
const image = "https://source.unsplash.com/1000x1000/?lady";

//styled linear progress
const BorderLinearProgress = styled(LinearProgress)(() => ({
  height: "4px",
  borderRadius: "5px",
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: "#F0F0F0",
  },
  [`& .${linearProgressClasses.bar}`]: {
    backgroundColor: "#16930C",
  },
}));

const EarningTabs = styled(Button)(() => ({
  textTransform: "none",
  background: "#F2F2F2",
  color: "#6C6C6C",
  fontSize: "9px",
  fontWeight: "400",
  fontFamily: "Inter",
  padding: "0 !important",
  width: "fit-content",
  minWidth: "31px",
  borderRadius: "16px",

  "&.active": {
    background: "#0063F5",
    color: "#fff",
  },
}));

//Earnings chart component
function EarningsChart() {
  // Function to format the Y-axis tick values
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <ResponsiveContainer>
      <AreaChart data={EarningsChartData} margin={{ top: 5, right: 5 }}>
        <XAxis
          dataKey="xaxis"
          tickLine={false}
          axisLine={false}
          dy={10}
          tick={{
            fontFamily: "Inter",
            fontSize: "10px",
          }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          dx={-10}
          tick={{
            fontFamily: "Inter",
            fontSize: "10px",
          }}
          tickFormatter={formatCurrency}
        />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="amt"
          stroke="#11bb9e"
          fill="#c8edd7"
          dot={false}
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// [PNL] Stacked bar chart component
const StackedBarChart = () => {
  // Function to add a gap property to each data object
  const newDataWithGap = (dataArray: any) => {
    return dataArray.map((item: any) => ({
      ...item,
      //return a gap of 1% of the sum of grayBar and greenBar
      gap: (item.grayBar + item.greenBar) * 0.01,
    }));
  };
  return (
    <ResponsiveContainer>
      <BarChart
        data={newDataWithGap(stackedBarData)}
        barSize={9.62}
        stackOffset="expand"
        margin={{ top: 10 }}
        barCategoryGap="20%"
      >
        <XAxis
          dataKey="days"
          tickLine={false}
          axisLine={false}
          dy={10}
          tick={{
            fontFamily: "Inter",
            fontSize: "10px",
          }}
        />
        <YAxis hide={true} />
        <Bar dataKey="greenBar" stackId={1} fill="#D8D8D8" radius={10} />

        {/* gap between the stacked bar */}
        <Bar dataKey="gap" stackId={1} fill="transparent" />

        <Bar dataKey="grayBar" stackId={1} fill="#5ED5A8" radius={10} />
      </BarChart>
    </ResponsiveContainer>
  );
};

const TraderSingle = () => {
  const [winAmount, setWinAmount] = useState(4564);
  const [lossAmount, setLossAmount] = useState(454);

  const [isCopyTraderModalOpen, setIsCopyTraderModalOpen] = useState(false);
  const [copyTradingAmount, setCopyTradingAmount] = useState("");
  const [isTraderCopied, setIsTraderCopied] = useState(false);

  const [openOptOutModal, setOpenOptOutModal] = useState(false);
  const [walletBalance, setWalletBalance] = useState(null);

  const {
    loading: walletLoading,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY);

  const router = useRouter();

  const toggleOptOutModal = () => {
    if (isTraderCopied) {
      setOpenOptOutModal(true);
    }
  };

  const toggleCopyTraderModal = (state: boolean) => {
    setIsCopyTraderModalOpen(state);
  };

  //get linear progress value with win and loss amount
  const getLinearProgressValue = () => {
    const total = winAmount + lossAmount;
    const winPercentage = (winAmount / total) * 100;
    return winPercentage;
  };

  const handleCopyButtonClick = () => {
    if (walletBalance === null || walletLoading) {
      alert("Loading wallet balance...");
      return;
    }
    if (walletBalance <= 0) {
      alert("Load your wallet before copy trading");
      router.push("/wallet");
    } else {
      toggleCopyTraderModal(true);
    }
  };

  useEffect(() => {
    if (wallet) {
      setWalletBalance(wallet.fiatWallet.balance);
    }
  }, [wallet]);

  useEffect(() => {
    const interval = setInterval(() => {
      refetchWallet();
    }, 1000 * 60); // Refetch every minute
    return () => clearInterval(interval);
  }, [refetchWallet]);

  return (
    <DefaultLayout pageTitle="Dollar App Pro | trader ">
      <OurProTradersWrapper sx={{ padding: "20px 25x", position: "relative" }}>
        <ProTraderCard sx={{ mt: "20px" }}>
          <Box
            className="trader"
            sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
          >
            <FlexRowItems>
              <img src={image} alt="profile" />
              <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                <FlexRowItems>
                  <span className="name">John Doe</span>
                  {isTraderCopied && (
                    <span
                      className="gray-tag-box"
                      style={{
                        fontSize: "9px",
                        color: "#585858",
                        marginLeft: "6px",
                      }}
                    >
                      copied
                    </span>
                  )}
                </FlexRowItems>
                <span className="followers">AUM: 500</span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{ alignItems: "center", gap: "10px", marginTop: "18px" }}
            >
              <Box className="followers" sx={{ color: "#000" }}>
                Profit Sharing
              </Box>
              <div
                className="gray-tag-box"
                style={{ fontSize: "9px", color: "#585858" }}
              >
                <span className="green_text">15%</span>
              </div>
            </FlexRowItems>
          </Box>
          <FlexRowItems
            sx={{
              padding: "0 10px",
              justifyContent: "space-between",
              mt: "15px",
            }}
          >
            <FlexColumnItems sx={{ gap: "5px" }}>
              <span style={{ fontSize: "9px" }}>Followers</span>
              <span className="blue_text">36</span>
            </FlexColumnItems>

            <FlexColumnItems sx={{ gap: "5px" }}>
              <span style={{ fontSize: "9px" }}>Trading Days</span>
              <span className="blue_text" style={{ textAlign: "center" }}>
                36
              </span>
            </FlexColumnItems>

            <FlexColumnItems sx={{ gap: "5px" }}>
              <span style={{ fontSize: "9px" }}>Trading Days</span>
              <span className="green_text" style={{ textAlign: "end" }}>
                36
              </span>
            </FlexColumnItems>
          </FlexRowItems>
        </ProTraderCard>

        <TraderSinglePermance>
          <Box className="Perfomance">
            <h1>Perfomance</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <FlexRowItems sx={{ justifyContent: "space-between" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{ fontWeight: "500", fontSize: "12px" }}
                >
                  340.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  ROI
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  className="green_text"
                  style={{ fontWeight: "500", fontSize: "12px" }}
                >
                  340.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Master PNL
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#252525",
                  }}
                >
                  340.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Win rate
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#252525",
                  }}
                >
                  5,006+
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Followers
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#DD4B4B",
                  }}
                >
                  340.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Max drawdown
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  className="green_text"
                  style={{ fontWeight: "500", fontSize: "12px" }}
                >
                  340.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Avg PNL per trade
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <h1 style={{ marginTop: "25px" }}>Details</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#252525",
                  }}
                >
                  Kes. 26,566, 566.00
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Total Assets
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  className="green_text"
                  style={{ fontWeight: "500", fontSize: "12px" }}
                >
                  14%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Profit loss ratio
                </span>
              </FlexColumnItems>
            </FlexRowItems>
            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <span className="green_text">Win:{winAmount}</span>
              <span className="green_text" style={{ color: "#585858" }}>
                Loss: {lossAmount}
              </span>
            </FlexRowItems>
            <BorderLinearProgress
              variant="determinate"
              value={getLinearProgressValue()}
              sx={{ mt: "10px" }}
            />
          </Box>
        </TraderSinglePermance>

        <TraderSinglePermance id="Earning Chart" sx={{ mt: "40px" }}>
          <Box className="Perfomance">
            <h1>Earning</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <Box sx={{ height: "200px" }}>
              <EarningsChart />
            </Box>
            <FlexRowItems
              sx={{ justifyContent: "space-between", marginTop: "20px" }}
            >
              <EarningTabs>1D</EarningTabs>
              <EarningTabs>1W</EarningTabs>
              <EarningTabs>1M</EarningTabs>
              <EarningTabs className="active">3M</EarningTabs>
              <EarningTabs>6M</EarningTabs>
              <EarningTabs>1Y</EarningTabs>
            </FlexRowItems>
          </Box>
        </TraderSinglePermance>

        <TraderSinglePermance
          id="PNL Chart"
          sx={{ mt: "40px", paddingBottom: "80px" }}
        >
          <Box className="Perfomance">
            <h1>PNL</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                ".select": {
                  background: "#F2F2F2",
                  fontFamily: "Inter",
                  fontSize: "9px",
                  fontWeight: "400",
                  color: "#6C6C6C",
                  borderRadius: "16px",
                  padding: "5px 15px",
                },
              }}
            >
              <span className="select">Weekly</span>
              <FlexRowItems
                sx={{
                  gap: "10px",
                  span: {
                    display: "flex",
                    alignItems: "center",
                    color: "#585858",
                    fontFamily: "Inter",
                    fontWeight: "400",
                    fontSize: "9px",
                    gap: "5px",
                    cursor: "pointer",
                  },
                }}
              >
                <span>
                  <PnLIcon />
                  Loss
                </span>
                <span>
                  <PnLIcon fillColor="#5ED5A8" rotationDegree={180} />
                  Profit
                </span>
              </FlexRowItems>
            </FlexRowItems>
            <Box sx={{ height: "200px" }}>
              <StackedBarChart />
            </Box>
          </Box>
        </TraderSinglePermance>

        {!isTraderCopied ? (
          <BlueButton
            sx={{
              position: "fixed",
              bottom: "calc(57px + 10px)",
              width: "90%",
              left: "50%",
              transform: "translateX(-50%)",

              ":hover": {
                background: "#1D6FF2",
              },
            }}
            onClick={handleCopyButtonClick}
          >
            Copy
          </BlueButton>
        ) : (
          <RedButton
            sx={{
              position: "fixed",
              bottom: "calc(57px + 10px)",
              width: "90%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
            onClick={() => toggleOptOutModal()}
          >
            Opt Out
          </RedButton>
        )}
      </OurProTradersWrapper>

      <CopyTraderModal
        isCopyTraderModalOpen={isCopyTraderModalOpen}
        onClose={() => toggleCopyTraderModal(false)}
        onOpen={() => toggleCopyTraderModal(true)}
        copyTradingAmount={copyTradingAmount}
        setCopyTradingAmount={setCopyTradingAmount}
        setIsTraderCopied={setIsTraderCopied}
      />

      {openOptOutModal && (
        <OptOutModal
          onClose={() => setOpenOptOutModal(false)}
          //TODO: dynamically replace John Doe to the current trader
          optOutMessage="You are initiating to cancel copy trading from John Doe."
        />
      )}
    </DefaultLayout>
  );
};

export default TraderSingle;

//Dummy Earnings chart data
const EarningsChartData = [
  {
    xaxis: "Jul",
    yaxis: 100,
    amt: 120,
  },
  {
    xaxis: "Aug",
    yaxis: 200,
    amt: 220,
  },
  {
    xaxis: "Sep",
    yaxis: 300,
    amt: 100,
  },
  {
    xaxis: "Oct",
    yaxis: 400,
    amt: 250,
  },
  {
    xaxis: "Nov",
    yaxis: 500,
    amt: 340,
  },
  {
    xaxis: "Dec",
    yaxis: 600,
    amt: 200,
  },
];

//Dummy stackedBar data
const stackedBarData = [
  {
    days: "Mon",
    grayBar: 500,
    greenBar: 200,
  },
  {
    days: "Tue",
    grayBar: 3000,
    greenBar: 1398,
  },
  {
    days: "Wed",
    grayBar: 2000,
    greenBar: 9800,
  },
  {
    days: "Thur",
    grayBar: 2780,
    greenBar: 3908,
  },
  {
    days: "Fri",
    grayBar: 1890,
    greenBar: 4800,
  },
  {
    days: "Sat",
    grayBar: 2390,
    greenBar: 3800,
  },
  {
    days: "Sun",
    grayBar: 3490,
    greenBar: 4300,
  },
];
