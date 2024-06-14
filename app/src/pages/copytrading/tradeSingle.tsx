import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  Drawdown,
  DrawdropTitle,
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import {
  Box,
  Button,
  Divider,
  LinearProgress,
  TextField,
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
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { useQuery } from "@apollo/client";
import { useRouter, useSearchParams } from "next/navigation";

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
  const [currency, setCurrency] = useState("USDT");
  const [amount, setAmount] = useState("");

  const [isCopyTraderModalOpen, setIsCopyTraderModalOpen] = useState(false);
  const [copyTradingAmount, setCopyTradingAmount] = useState("");
  const [isTraderCopied, setIsTraderCopied] = useState(false);

  const [openOptOutModal, setOpenOptOutModal] = useState(false);
  const [walletBalance, setWalletBalance] = useState(null);

  const [selectedItem, setSelectedItem] = useState("");
  const [selectLeverage, setLeverage] = useState("");
  const [selectLock, setLock] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  console.log("traderData", traderData);

  const handleSelectChange = (event) => {
    setSelectedItem(event.target.value);
  };

  const handleLeverageChange = (event) => {
    setLeverage(event.target.value);
  };

  const handleLockChange = (event) => {
    setLock(event.target.value);
  };

  const {
    loading: walletLoading,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY);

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

  const handleCurrencyChange = (event) => {
    setCurrency(event.target.value);
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleCopyButtonClick = () => {
    setIsTraderCopied(true);
    router.push({
      pathname: "/copytrading/receiptTrade",
      query: {
        trader: JSON.stringify(traderData),
        amount: amount,
      },
    } as any);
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
      <OurProTradersWrapper
        sx={{
          padding: "10px 25x",
          position: "relative",
        }}
      >
        <ProTraderCard>
          <Box
            className="trader"
            sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
          >
            <FlexRowItems>
              <img src={traderData?.profileImage} alt="profile" />
              <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                <FlexRowItems>
                  <Box
                    className="name"
                    sx={{
                      fontWeight: "500",
                      fontSize: "15px",
                      fontFamily: "Montserrat",
                      color: "#393939",
                    }}
                  >
                    {traderData?.name}
                  </Box>
                  {isTraderCopied && (
                    <span
                      className="gray-tag-box"
                      style={{
                        fontSize: "9px",
                        color: "#585858",
                        marginLeft: "6px",
                      }}
                    >
                      Copied
                    </span>
                  )}
                </FlexRowItems>
                <Box
                  className="followers"
                  sx={{
                    fontWeight: "700",
                    fontSize: "12px",
                    fontFamily: "Montserrat",
                    color: "#0063F5",
                  }}
                >
                  AMT: {traderData?.aum}
                </Box>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems
              sx={{ alignItems: "center", gap: "10px", marginTop: "18px" }}
            >
              <Box
                className="followers"
                sx={{
                  color: "#6C6C6C",
                  fontWeight: 400,
                  fontSize: "9px",
                  fontFamily: "Inter",
                }}
              >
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
              <span
                style={{
                  fontSize: "9px",
                  color: "#6C6C6C",
                  fontFamily: "Montserrat",
                }}
              >
                Followers
              </span>
              <span className="blue_text">{traderData?.followers}</span>
            </FlexColumnItems>

            <FlexColumnItems sx={{ gap: "5px" }}>
              <span
                style={{
                  fontSize: "9px",
                  color: "#6C6C6C",
                  fontFamily: "Montserrat",
                }}
              >
                Trading Days
              </span>
              <span className="blue_text" style={{ textAlign: "center" }}>
                36
              </span>
            </FlexColumnItems>

            <FlexColumnItems sx={{ gap: "5px" }}>
              <Drawdown>
                <DrawdropTitle>
                  Max Drawdown{" "}
                  <span
                    style={{
                      textAlign: "center",
                      backgroundColor: "#F0F0F0",
                      borderRadius: "4px",
                      padding: "2px 4px 2px 4px",
                      marginLeft: "3px",
                      color: "#FC5656",
                    }}
                  >
                    30 days
                  </span>
                </DrawdropTitle>
                <Box
                  sx={{
                    display: "flex",
                    textAlign: "flex-end",
                    justifyContent: "flex-end",
                    borderRadius: "4px",
                    color: "#FC5656",
                    fontSize: "9px",
                  }}
                >
                  {traderData.maxDrawdown30days}
                </Box>
              </Drawdown>
            </FlexColumnItems>
          </FlexRowItems>
        </ProTraderCard>

        <TraderSinglePermance>
          <Box className="Perfomance">
            <h1>Perfomance</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <FlexRowItems sx={{ justifyContent: "space-between" }}>
              <FlexColumnItems>
                <label
                  htmlFor="select-items"
                  style={{
                    background: "#F0F0F0",
                    fontSize: "9px",
                    padding: "2px",
                    color: "#585858",
                    width: "100px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  Select Items to Copy
                </label>
                <select
                  id="select-items"
                  value={selectedItem}
                  onChange={handleSelectChange}
                  style={{
                    fontSize: "12px",
                    borderRadius: "4px",
                    border: "none",
                    background: "none",
                    padding: "2px 0",
                    marginTop: "2px",
                    color: "#16930C",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="" disabled id="options">
                    Select an option
                  </option>
                  <option value="USDT Perpetuals" id="options">
                    USDT Perpetuals
                  </option>
                  <option value="Spot" id="options">
                    Spot
                  </option>
                </select>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems sx={{ gap: "5px" }}>
                <span
                  className="green_text"
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                  }}
                >
                  +97.7%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858", gap: "7px" }}
                >
                  {selectedItem && (
                    <span
                      className="gray-tag-box"
                      style={{ fontSize: "9px", color: "#585858" }}
                    >
                      {selectedItem}
                    </span>
                  )}{" "}
                  <span className="green_text">7%</span>
                </span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <span
                  style={{
                    fontWeight: "500",
                    fontSize: "12px",
                    color: "#252525",
                  }}
                >
                  {traderData.roi7days}
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Win rate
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
                  -3.47%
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
                  +12.47%
                </span>
                <span
                  className="gray-tag-box"
                  style={{ fontSize: "9px", color: "#585858" }}
                >
                  Avg PNL per trade
                </span>
              </FlexColumnItems>
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <FlexColumnItems>
                <select
                  id="select-items"
                  value={selectLeverage}
                  onChange={handleLeverageChange}
                  style={{
                    fontSize: "11px",
                    borderRadius: "4px",
                    border: "none",
                    padding: "2px 0",
                    marginTop: "2px",
                    color: "#585858",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="" disabled id="options">
                    Select Desired Leverage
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

              <FlexColumnItems sx={{ gap: "5px", alignItems: "flex-end" }}>
                <select
                  id="select-items"
                  value={selectLock}
                  onChange={handleLockChange}
                  style={{
                    fontSize: "11px",
                    borderRadius: "4px",
                    border: "none",
                    padding: "2px 0",
                    marginTop: "2px",
                    color: "#585858",
                    lineHeight: "14px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <option value="" disabled id="options">
                    Select Lock Period
                  </option>
                  <option value="7 Days" id="options">
                    7 Days
                  </option>
                  <option value="30 Days" id="options">
                    30 Days
                  </option>
                  <option value="90 Days" id="options">
                    90 Days
                  </option>
                </select>
              </FlexColumnItems>
            </FlexRowItems>
          </Box>
        </TraderSinglePermance>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "10px",
            margin: "3rem 0 0 0",
          }}
        >
          <h2
            style={{
              fontFamily: "Montserrat",
              fontWeight: 700,
              fontSize: "12px",
              color: "#6C6C6C",
            }}
          >
            Max. 300,000 USD
          </h2>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              width: "100%",
            }}
          >
            <TextField
              id="amount-input"
              label={`0.0 ${currency === "USDT" ? "USD" : "KSH"}`}
              variant="outlined"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              fullWidth
              placeholder="Enter amount"
              InputProps={{
                sx: {
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                },
              }}
            />
          </Box>
        </Box>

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
          {isTraderCopied ? "Continue" : "Copy"}
        </BlueButton>
        {/* {!isTraderCopied ? (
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
        )} */}
      </OurProTradersWrapper>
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
