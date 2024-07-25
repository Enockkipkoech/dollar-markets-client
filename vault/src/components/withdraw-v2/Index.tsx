import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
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

import { ConnectBox, ConnectBtn } from "@/styles/TopNavBar/TopNav-styles";
import LoadingSpinner from "../Loading";
import {
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import Spinner from "../Spinner";
import { contracts } from "@/contracts/config";
import SelectInput from "@mui/material/Select/SelectInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";

const formattoAddress = (toAddress: string) => {
  return toAddress.length > 10
    ? `${toAddress.substring(0, 4)}...${toAddress.substring(
      toAddress.length - 4
    )}`
    : toAddress;
};

const Index = () => {
  const [inputFields, setInputFields] = useState({
    token: "0x6ce8dA28E2f864420840cF74474eFf5fD80E65B8",
    toAddress: "0xA78517A90c38750958Fe866AB1D840fE795Ce32b",
    amount: "100",
    leverage: "1x",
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

  useEffect(() => { }, [selectedShillerTrades]);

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

  const { data: hash, writeContract } = useWriteContract();
  const performWithdraw = async () => {
    console.log("Started ....");
    writeContract({
      address: contracts.vault.address!,
      abi: contracts.vault.abi,
      functionName: "withdraw",
      args: [
        inputFields.token,
        inputFields.toAddress,
        inputFields.amount,
        inputFields.leverage,
      ],
    });
  };

  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });

  const { data: getCopyTrades } = useReadContract({
    address: contracts.vault.address!,
    abi: contracts.vault.abi,
    functionName: "getCopyTrades",
    args: [],
  });

  console.log("Data on index: ", getCopyTrades);

  const handleChangeForLeverage = (event: SelectChangeEvent) => {
    setInputFields({ ...inputFields, leverage: event.target.value as string });
  };

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Withdraw</ShillerTitle>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
            <TextField
              name="token"
              label="Token"
              placeholder="0xc29...B654"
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
              name="toAddress"
              label="To"
              variant="outlined"
              value={inputFields.toAddress}
              placeholder="0xc29...B654"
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
              name="amount"
              label="Amount"
              variant="outlined"
              value={inputFields.amount}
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
            <FormControl fullWidth>
              <InputLabel
                sx={{
                  color: "#fff", // Placeholder color
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: 500,
                  "&.Mui-focused": {
                    color: "#fff", // Color when focused
                  },
                }}
                shrink={true} // Always show the label as placeholder
              >
                Leverage
              </InputLabel>
              <Select
                labelId="leverage-label"
                id="leverage"
                value={inputFields.leverage}
                label="Leverage"
                onChange={handleChangeForLeverage}
                displayEmpty
                sx={{
                  color: "#fff", // Text color
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#6C7293",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#6C7293",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#6C7293",
                  },
                }}
                inputProps={{
                  sx: {
                    color: "#fff", // Text color
                  },
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      bgcolor: "#333", // Background color of the dropdown menu
                      color: "#fff", // Text color of the dropdown items
                    },
                  },
                }}
              >
                <MenuItem value="" disabled>
                  Select Leverage
                </MenuItem>
                <MenuItem value={1}>Trade 1 of 1</MenuItem>
                <MenuItem value={3}>3x</MenuItem>
                <MenuItem value={5}>5x</MenuItem>
              </Select>
            </FormControl>

            <div
              style={{ display: "flex", justifyContent: "center", top: "2rem" }}
            >
              <ConnectBox>
                <ConnectBtn onClick={() => performWithdraw()}>
                  {isLoading ? <Spinner /> : "Withdraw"}
                </ConnectBtn>
              </ConnectBox>
            </div>
          </Box>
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
          ) : getCopyTrades!?.length > 0 ? (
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
                      toAddress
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
                  {getCopyTrades?.map((trade, index) => (
                    <TableRow key={index}>
                      <TableCell
                        style={{
                          color: "#fff",
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          borderBottomColor: "#2C2E33",
                        }}
                      >
                        {`${trade.userName}`}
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
                        {formattoAddress(
                          "0xc29e87A71126147AF6bE73c0aCE30e98637dB654"
                        )}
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

export default Index;
