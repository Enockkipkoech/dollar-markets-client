import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  OurProTradersWrapper,
  ProTraderCard,
  TraderSinglePermance,
} from "@/styles/traders-styles";
import {
  Box,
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
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Bar,
} from "recharts";
import { BlueButton } from "@/styles/Buttons";

//custom image url
const image = "https://source.unsplash.com/1000x1000/?lady";

function EarningsChart() {
  // Function to format the Y-axis tick values
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  const data = [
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
  return (
    <ResponsiveContainer>
      <AreaChart data={data} margin={{ right: 5 }}>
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

const TraderSingle = () => {
  const [winAmount, setWinAmount] = useState(4564);
  const [lossAmount, setLossAmount] = useState(454);

  //get linear progress value with win and loss amount
  const getLinearProgressValue = () => {
    const total = winAmount + lossAmount;
    const winPercentage = (winAmount / total) * 100;
    return winPercentage;
  };

  return (
    <DefaultLayout pageTitle="Dollar Markets Pro | trader ">
      <OurProTradersWrapper sx={{ padding: "20px 25x", position: "relative" }}>
        <ProTraderCard sx={{ mt: "20px" }}>
          <Box
            className="trader"
            sx={{ minHeight: "32px", padding: "0 10px 8px 10px !important" }}
          >
            <FlexRowItems>
              <img src={image} alt="profile" />
              <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                <span className="name">John Doe</span>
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

        <TraderSinglePermance sx={{ mt: "40px", paddingBottom: "80px" }}>
          <Box className="Perfomance">
            <h1>Earning</h1>
            <Divider sx={{ background: "#DCD9CE", m: "10px 0" }} />
            <Box sx={{ height: "200px" }}>
              <EarningsChart />
            </Box>
          </Box>
        </TraderSinglePermance>

        <BlueButton
          sx={{
            position: "fixed",
            bottom: "calc(57px + 10px)",
            width: "90%",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          Copy
        </BlueButton>
      </OurProTradersWrapper>
    </DefaultLayout>
  );
};

export default TraderSingle;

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
