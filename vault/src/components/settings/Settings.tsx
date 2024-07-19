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

const formattoAddress = (toAddress: string) => {
  return toAddress.length > 10
    ? `${toAddress.substring(0, 4)}...${toAddress.substring(
        toAddress.length - 4
      )}`
    : toAddress;
};

const Index = () => {
  const [inputFields, setInputFields] = useState({
    token: "",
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
  const [manager, setManager] = useState("");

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

  const { data: hash, writeContract } = useWriteContract();
  const performWithdraw = async () => {
    console.log("Started approving  ....");
    writeContract({
      address: contracts.vault.address!,
      abi: contracts.vault.abi,
      functionName: "setAllowedToken",
      args: [inputFields.token],
    });

    setInputFields({ token: "" });
  };

  const ownerSetManager = async () => {
    console.log("Started setting manager  ....");
    writeContract({
      address: contracts.vault.address!,
      abi: contracts.vault.abi,
      functionName: "setManager",
      args: [manager],
    });

    setInputFields({ token: "" });
  };

  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });

  const { data: getCopyTrades } = useReadContract({
    address: contracts.vault.address!,
    abi: contracts.vault.abi,
    functionName: "getCopyTrades",
    args: [],
  });

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Set Allowed Token</ShillerTitle>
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

            <div
              style={{ display: "flex", justifyContent: "center", top: "2rem" }}
            >
              <ConnectBox>
                <ConnectBtn onClick={() => performWithdraw()}>
                  {isLoading ? <Spinner /> : "Set Token"}
                </ConnectBtn>
              </ConnectBox>
            </div>
          </Box>
        </ShillerContent>
        <ShillerContent>
          <ShillerTitle>Set Manager</ShillerTitle>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
            <TextField
              name="manager"
              label="manager"
              placeholder="0xc29...B654"
              variant="outlined"
              value={manager}
              onChange={(e) => {
                setManager(e.target.value);
              }}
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

            <div
              style={{ display: "flex", justifyContent: "center", top: "2rem" }}
            >
              <ConnectBox>
                <ConnectBtn onClick={() => ownerSetManager()}>
                  {isLoading ? <Spinner /> : "Set Manager"}
                </ConnectBtn>
              </ConnectBox>
            </div>
          </Box>
        </ShillerContent>
      </ShillerWrapper>
    </ShillerContainer>
  );
};

export default Index;
