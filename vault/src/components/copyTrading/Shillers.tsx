import React, { useEffect, useState } from "react";
import {
  ShillerCard,
  ShillerContainer,
  ShillerContent,
  ShillerData,
  ShillerName,
  ShillerTable,
  ShillerTableContent,
  ShillerTitle,
  ShillerTrader,
  ShillerType,
  ShillerWrapper,
  TableBtn,
  TableTitle,
} from "@/styles/CopyTrading/Shillers-styles";
import {
  Badge,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
} from "@mui/material";
import Image from "next/image";

const shillerInfoArray = [
  {
    amount: 0,
    createdAt: "2024-07-12T12:34:56Z",
    id: "1",
    leverage: 3,
    period: "21 Days",
    status: "pending",
    tradeGroupId: "tradegrpi10",
    trader: {
      type: "cryptoTrader",
      bio: "Experienced crypto trader.",
      averageReturn: 10.5,
      createdAt: "2024-01-01T12:00:00Z",
      followers: 1000,
      id: "tradegrpi10",
      name: "GVR",
      platform: "Binance",
      riskLevel: "Medium",
      successRate: 85,
      tradesCopied: 200,
      tradingStyle: "Aggressive",
      yearOfExperience: 5,
      photo: "/Profile1.png",
    },
    user: {
      firstName: "Jav",
      lastName: "Kirui",
      photo: "/Profile1.png",
      email: "jav.kirui@example.com",
      phone: "123-456-7890",
      pkAddress: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
      username: "javkirui",
    },
  },
  {
    amount: 0,
    createdAt: "2024-07-12T12:34:56Z",
    id: "2",
    leverage: 2,
    period: "21 Days",
    status: "pending",
    tradeGroupId: "tradegrpi10",
    trader: {
      type: "cryptoTrader",
      bio: "Stock market expert.",
      averageReturn: 12.5,
      createdAt: "2023-06-01T12:00:00Z",
      followers: 1500,
      id: "tradegrpi10",
      name: "Alice",
      platform: "Bybit",
      riskLevel: "Low",
      successRate: 90,
      tradesCopied: 300,
      tradingStyle: "Conservative",
      yearOfExperience: 8,
      photo: "/Profile2.png",
    },
    user: {
      firstName: "Michelle",
      lastName: "Johnson",
      photo: "/Profile2.png",
      email: "michelle.johnson@example.com",
      phone: "234-567-8901",
      pkAddress: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
      username: "michellejohnson",
    },
  },
  {
    amount: 0,
    createdAt: "2024-07-12T12:34:56Z",
    id: "3",
    leverage: 3,
    period: "21 Days",
    status: "ongoing",
    tradeGroupId: "tradegrpi10",
    trader: {
      type: "cryptoTrader",
      bio: "Forex trading professional.",
      averageReturn: 8.5,
      createdAt: "2022-03-01T12:00:00Z",
      followers: 500,
      id: "tradegrpi10",
      name: "Bob",
      platform: "eToro",
      riskLevel: "High",
      successRate: 75,
      tradesCopied: 100,
      tradingStyle: "Moderate",
      yearOfExperience: 3,
      photo: "/Profile3.png",
    },
    user: {
      firstName: "Kimuzi",
      lastName: "Smith",
      photo: "/Profile3.png",
      email: "kimuzi.smith@example.com",
      phone: "345-678-9012",
      pkAddress: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
      username: "kimuzi",
    },
  },
];

const formatAddress = (address: string) => {
  return address.length > 10
    ? `${address.substring(0, 4)}...${address.substring(address.length - 4)}`
    : address;
};

const Shillers = () => {
  const [selectedShiller, setSelectedShiller] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const uniqueShillers = Array.from(
    new Set(shillerInfoArray.map((trade) => trade.trader.id))
  ).map((id) => shillerInfoArray.find((trade) => trade.trader.id === id)?.trader);

  const selectedShillerTrades = shillerInfoArray.filter(
    (trade) => trade.trader.id === selectedShiller
  );

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };

  const getFilteredTableData = () => {
    if (!selectedShillerTrades) return [];
    switch (selectedTab) {
      case 0:
        return selectedShillerTrades.filter(
          (trade) => trade.status === "pending"
        );
      case 1:
        return selectedShillerTrades.filter(
          (trade) => trade.status === "ongoing"
        );
      case 2:
        return selectedShillerTrades.filter(
          (trade) => trade.status === "completed"
        );
      default:
        return selectedShillerTrades;
    }
  };

  const countTradesByStatus = (status: string) => {
    return selectedShillerTrades
      ? selectedShillerTrades.filter((trade) => trade.status === status)
        .length
      : 0;
  };

  const CustomBadge = ({ count }: { count: number }) =>
    count > 0 ? (
      <Box
        sx={{
          backgroundColor: "#212126",
          color: "#6C7293",
          borderRadius: "50%",
          padding: "2px",
          fontSize: "12px",
          fontWeight: "bold",
          display: "inline-block",
          minWidth: "20px",
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        {count}
      </Box>
    ) : null;

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Top Shillers</ShillerTitle>
          {uniqueShillers.map((shiller, index) => (
            <ShillerCard
              key={index}
              onClick={() => setSelectedShiller(shiller?.id ?? null)}
              style={{
                cursor: "pointer",
                backgroundColor:
                  selectedShiller === shiller?.id ? "#131316" : "",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              <ShillerData>
                <Image
                  src={shiller?.photo ?? ""}
                  height={50}
                  width={50}
                  alt="profile"
                />
                <Box>
                  <ShillerName>{shiller?.name}</ShillerName>
                  <ShillerType>{shiller?.type}</ShillerType>
                </Box>
              </ShillerData>
              <ShillerTrader>{shiller?.followers} Traders</ShillerTrader>
            </ShillerCard>
          ))}
        </ShillerContent>
        <ShillerTable>
          <ShillerTableContent>
            <TableTitle>Copy Trades</TableTitle>
            <TableBtn>Invest</TableBtn>
          </ShillerTableContent>
          <Box sx={{ display: "flex" }}>
            <Box
              sx={{
                display: "flex",
                gap: "10px",
              }}
            >
              <Box
                onClick={() => handleTabChange(0)}
                sx={{
                  color: "#6C7293",
                  borderBottom:
                    selectedTab === 0 ? "2px solid #898EA9" : "none",
                  fontFamily: "DM Sans",
                  padding: "10px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Pending
                <CustomBadge count={countTradesByStatus("pending")} />
              </Box>
              <Box
                onClick={() => handleTabChange(1)}
                sx={{
                  color: "#6C7293",
                  borderBottom:
                    selectedTab === 1 ? "2px solid #898EA9" : "none",
                  fontFamily: "DM Sans",
                  padding: "10px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Ongoing
                <CustomBadge count={countTradesByStatus("ongoing")} />
              </Box>
              <Box
                onClick={() => handleTabChange(2)}
                sx={{
                  color: "#6C7293",
                  borderBottom:
                    selectedTab === 2 ? "2px solid #898EA9" : "none",
                  fontFamily: "DM Sans",
                  padding: "10px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Completed
                <CustomBadge count={countTradesByStatus("completed")} />
              </Box>
            </Box>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    style={{
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    }}
                  >
                    Trader Name
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    }}
                  >
                    Address
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    }}
                  >
                    Amount&nbsp;
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    }}
                  >
                    Leverage&nbsp;
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    }}
                  >
                    Duration&nbsp;
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {getFilteredTableData().map((row) => (
                  <TableRow
                    key={row.user.firstName}
                    sx={{
                      "&:last-child td, &:last-child th": {
                        borderBottom: "none",
                      },
                    }}
                  >
                    <TableCell
                      component="th"
                      scope="row"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        color: "white",
                        borderBottomColor: "#2C2E33",
                        fontFamily: "DM Sans",
                        fontWeight: "400",
                        fontSize: "14px",
                        gap: "9px",
                      }}
                    >
                      <Image
                        src="/Profile2.png"
                        height={30}
                        width={30}
                        alt=""
                        style={{ borderRadius: "50%" }}
                      />
                      {row.user.lastName}
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{
                        color: "#6C7293",
                        borderBottomColor: "#2C2E33",
                        fontFamily: "DM Sans",
                        fontWeight: "400",
                        fontSize: "14px",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        navigator.clipboard.writeText(row.user.pkAddress)
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          textAlign: "center",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                          textOverflow: "ellipsis",
                        }}
                      >
                        <div
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: "100%",
                          }}
                        >
                          {formatAddress(row.user.pkAddress)}
                        </div>
                      </Box>
                    </TableCell>

                    <TableCell
                      align="center"
                      style={{
                        color: "white",
                        borderBottomColor: "#2C2E33",
                        fontFamily: "DM Sans",
                        fontWeight: "400",
                        fontSize: "14px",
                      }}
                    >
                      $ {row.amount}
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{
                        color: "white",
                        borderBottomColor: "#2C2E33",
                        fontFamily: "DM Sans",
                        fontWeight: "400",
                        fontSize: "14px",
                      }}
                    >
                      {row.leverage}
                    </TableCell>
                    <TableCell
                      align="center"
                      style={{
                        color: "white",
                        borderBottomColor: "#2C2E33",
                        fontFamily: "DM Sans",
                        fontWeight: "400",
                        fontSize: "14px",
                      }}
                    >
                      {row.period}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </ShillerTable>
      </ShillerWrapper>
    </ShillerContainer>
  );
};

export default Shillers;
