import React, { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import Image from "next/image";
import { useQuery } from "@apollo/client";
import { COPY_TRADES_QUERY, ICopyTrade, ITrader } from "@/queries/copytrades";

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

const formatAddress = (address: string) => {
  return address.length > 10
    ? `${address.substring(0, 4)}...${address.substring(address.length - 4)}`
    : address;
};

const Shillers = () => {
  const [selectedShiller, setSelectedShiller] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const {
    loading: tradesLoading,
    error: tradesError,
    data: tradesData,
    refetch: refetchTrades,
  } = useQuery<{ copyTrades: ICopyTrade[] }>(COPY_TRADES_QUERY, {
    variables: {},
  });

  useEffect(() => {
    if (tradesLoading) {
      console.log("Loading trades...");
    } else if (tradesError) {
      console.error("Error fetching trades:", tradesError);
    } else if (tradesData) {
      console.log("Fetched trades data:", tradesData);
    }
  }, [tradesLoading, tradesError, tradesData]);

  // Filter unique shillers based on their IDs
  const uniqueShillers = tradesData?.copyTrades.reduce((acc: ITrader[], trade) => {
    if (!acc.some(trader => trader.id === trade.trader.id)) {
      acc.push(trade.trader);
    }
    return acc;
  }, []) || [];

  // Filter trades based on selected shiller and tab index
  const selectedShillerTrades = useMemo(() => {
    return tradesData?.copyTrades.filter(
      (trade) => selectedShiller === trade.trader.id
    ) || [];
  }, [selectedShiller, tradesData]);

  useEffect(() => {
    console.log("Selected shiller trades:", selectedShillerTrades);
  }, [selectedShillerTrades]);

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };

  const getFilteredTableData = () => {
    switch (selectedTab) {
      case 0:
        return selectedShillerTrades.filter((trade) => trade.status === "Pending");
      case 1:
        return selectedShillerTrades.filter((trade) => trade.status === "Ongoing");
      case 2:
        return selectedShillerTrades.filter((trade) => trade.status === "Completed");
      default:
        return selectedShillerTrades;
    }
  };

  const countTradesByStatus = (status: string) => {
    return selectedShillerTrades.filter((trade) => trade.status === status).length;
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

  const handleShillerCardClick = (shillerId: string | null) => {
    setSelectedShiller(shillerId);
  };

  if (tradesLoading) return <p>Loading trades...</p>;
  if (tradesError) return <p>Error fetching trades: {tradesError.message}</p>;

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Top Shillers</ShillerTitle>
          {uniqueShillers.map((shiller, index) => (
            <ShillerCard
              key={index}
              onClick={() => handleShillerCardClick(shiller?.id ?? null)}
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
                  src={shiller?.photo ?? "/Profile2.png"}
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
          <TableContainer
            sx={{
              maxHeight: "400px",
              overflowY: "auto",
              "&::-webkit-scrollbar": {
                display: "none",
              },
              msOverflowStyle: "none", // IE and Edge
              scrollbarWidth: "none", // Firefox
            }}
          >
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
                {getFilteredTableData().map((trade, index) => (
                  <TableRow
                    key={trade.user.firstName}
                    sx={{
                      "&:last-child td, &:last-child th": {
                        borderBottom: "none",
                      },
                      backgroundColor: index % 2 === 0 ? "#131316" : "transparent",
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
                      {trade.user.lastName}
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
                      onClick={() => navigator.clipboard.writeText(trade.user.pkAddress)}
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
                          {formatAddress(trade.user.pkAddress)}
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
                      $ {trade.amount}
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
                      {trade.leverage}x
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
                      {trade.period} days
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
