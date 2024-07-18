import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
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
} from "@/styles/Withdraw-v2/Shillers2-styles";
import LoadingSpinner from "../Loading";

const formatAddress = (address: string) => {
  return address.length > 10
    ? `${address.substring(0, 4)}...${address.substring(address.length - 4)}`
    : address;
};

const Shillers2 = () => {
  const [inputFields, setInputFields] = useState({
    token: "",
    address: "",
    email: "",
    leverage: "",
  });

  const handleInputChange = (event: any) => {
    const { name, value } = event.target;
    setInputFields((prevFields) => ({
      ...prevFields,
      [name]: value,
    }));
  };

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
    } else if (tradesError) {
      console.error("Error fetching trades:", tradesError);
    } else if (tradesData) {
    }
  }, [tradesLoading, tradesError, tradesData]);

  // Filter unique shillers based on their IDs
  const uniqueShillers =
    tradesData?.copyTrades.reduce((acc: ITrader[], trade) => {
      if (!acc.some((trader) => trader.id === trade.trader.id)) {
        acc.push(trade.trader);
      }
      return acc;
    }, []) || [];

  // Filter trades based on selected shiller and tab index
  const selectedShillerTrades = useMemo(() => {
    return (
      tradesData?.copyTrades.filter(
        (trade) => selectedShiller === trade.trader.id
      ) || []
    );
  }, [selectedShiller, tradesData]);

  useEffect(() => {}, [selectedShillerTrades]);

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };

  const getFilteredTableData = () => {
    switch (selectedTab) {
      case 0:
        return selectedShillerTrades.filter(
          (trade) => trade.status === "Pending"
        );
      case 1:
        return selectedShillerTrades.filter(
          (trade) => trade.status === "Ongoing"
        );
      case 2:
        return selectedShillerTrades.filter(
          (trade) => trade.status === "Completed"
        );
      default:
        return selectedShillerTrades;
    }
  };

  const countTradesByStatus = (status: string) => {
    return selectedShillerTrades.filter((trade) => trade.status === status)
      .length;
  };

  const CustomBadge = ({ count }: { count: number }) =>
    count > 0 ? (
      <Box
        sx={{
          backgroundColor: "#212126",
          color: "#fff",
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

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Top Shillers</ShillerTitle>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
            <TextField
              name="token"
              label="Token"
              variant="outlined"
              value={inputFields.token}
              onChange={handleInputChange}
              fullWidth
              sx={{
                input: { color: "#fff" },
                label: { color: "#6C7293" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#2C2E33",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": { borderColor: "#3F4147" },
                  "&.Mui-focused fieldset": { borderColor: "#3F4147" },
                  borderRadius: "8px",
                },
              }}
            />
            <TextField
              name="address"
              label="Address"
              variant="outlined"
              value={inputFields.address}
              onChange={handleInputChange}
              fullWidth
              sx={{
                input: { color: "#fff" },
                label: { color: "#6C7293" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#2C2E33",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": { borderColor: "#3F4147" },
                  "&.Mui-focused fieldset": { borderColor: "#3F4147" },
                  borderRadius: "8px",
                },
              }}
            />
            <TextField
              name="email"
              label="Email"
              variant="outlined"
              value={inputFields.email}
              onChange={handleInputChange}
              fullWidth
              sx={{
                input: { color: "#fff" },
                label: { color: "#6C7293" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#2C2E33",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": { borderColor: "#3F4147" },
                  "&.Mui-focused fieldset": { borderColor: "#3F4147" },
                  borderRadius: "8px",
                },
              }}
            />
            <TextField
              name="leverage"
              label="Leverage"
              variant="outlined"
              value={inputFields.leverage}
              onChange={handleInputChange}
              fullWidth
              sx={{
                input: { color: "#fff" },
                label: { color: "#6C7293" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#2C2E33",
                    borderRadius: "8px",
                  },
                  "&:hover fieldset": { borderColor: "#3F4147" },
                  "&.Mui-focused fieldset": { borderColor: "#3F4147" },
                  borderRadius: "8px",
                },
              }}
            />
          </Box>
          {/* {uniqueShillers.length > 0 ? (
            uniqueShillers.map((shiller, index) => (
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
                    style={{ borderRadius: '8px' }}
                  />
                  <Box>
                    <ShillerName>{shiller?.name}</ShillerName>
                    <ShillerType>{shiller?.type || "CryptoTrader"}</ShillerType>
                  </Box>
                </ShillerData>
                <ShillerTrader>{shiller?.followers} Traders</ShillerTrader>
              </ShillerCard>
            ))
          ) : (
            <p
              style={{
                color: "#6c7293",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px",
                textAlign: "center",
                margin: "20px 0",
                backgroundColor: "#131316",
                padding: "10px",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
            >
              No shillers found. Maybe they all went on vacation!
            </p>
          )} */}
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
                <CustomBadge count={countTradesByStatus("Pending")} />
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
                <CustomBadge count={countTradesByStatus("Ongoing")} />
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
                <CustomBadge count={countTradesByStatus("Completed")} />
              </Box>
            </Box>
          </Box>
          {tradesLoading ? (
            <LoadingSpinner />
          ) : getFilteredTableData().length > 0 ? (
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
                      Amount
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
                      Leverage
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
                      Duration
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {getFilteredTableData().map((trade, index) => (
                    <TableRow key={index}>
                      <TableCell
                        style={{
                          color: "#fff",
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          borderBottomColor: "#2C2E33",
                        }}
                      >
                        {`${trade.user.firstName} ${trade.user.lastName}`}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{
                          color: "#6C7293",
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          borderBottomColor: "#2C2E33",
                        }}
                      >
                        {formatAddress(trade.user.pkAddress)}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{
                          color: "#fff",
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          borderBottomColor: "#2C2E33",
                        }}
                      >
                        ${trade.amount}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{
                          color: "#fff",
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          borderBottomColor: "#2C2E33",
                        }}
                      >
                        {trade.leverage}x
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{
                          color: "#fff",
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          borderBottomColor: "#2C2E33",
                        }}
                      >
                        {trade.period} Day(s)
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <p
              style={{
                color: "#6c7293",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px",
                textAlign: "center",
                margin: "20px 0",
                backgroundColor: "#131316",
                padding: "10px",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
            >
              No trades found. Try selecting another Shiller or Status.
            </p>
          )}
        </ShillerTable>
      </ShillerWrapper>
    </ShillerContainer>
  );
};

export default Shillers2;
