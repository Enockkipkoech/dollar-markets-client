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
  ShillerType,
  ShillerWrapper,
  TableBtn,
  TableTitle,
} from "@/styles/CopyTrading/Shillers-styles";
import {
  Badge,
  Box,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
} from "@mui/material";
import Image from "next/image";
import { useQuery } from "@apollo/client";
import { COPY_TRADES_QUERY, ICopyTrade } from "@/queries/copytrades";

interface TableData {
  name: string;
  calories: string;
  fat: string;
  carbs: string;
  protein: string;
  status: "pending" | "ongoing" | "completed";
}

interface ShillerInfo {
  name: string;
  profileImage: string;
  traders: number;
  tableData: {
    name: string;
    calories: string;
    fat: number;
    carbs: number;
    protein: string;
  }[];
}


const formatAddress = (address: string) => {
=======
const shillerInfoArray: ShillerInfo[] = [
  {
    name: "GVR",
    type: "Crypto Trader",
    traders: "4 Traders",
    profileImage: "/Profile1.png",
    tableData: [
      {
        name: "Jav Kirui",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
        status: "pending",
      },
      {
        name: "Michelle",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
        status: "pending",
      },
      {
        name: "Kimuzi",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
        status: "ongoing",
      },
      {
        name: "Allan",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
        status: "ongoing",
      },
      {
        name: "Oscar",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
        status: "completed",
      },
      {
        name: "GrandP'",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
        status: "completed",
      },
      {
        name: "Gamer",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
        status: "completed",
      },
    ],
  },
  {
    name: "Alice",
    type: "Stock Trader",
    traders: "5 Traders",
    profileImage: "/Profile2.png",
    tableData: [
      {
        name: "Trade 1",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "134,653",
        carbs: "1x",
        protein: "21 Days",
        status: "ongoing",
      },
      {
        name: "Trade 2",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "164,990",
        carbs: "2x",
        protein: "21 Days",
        status: "ongoing",
      },
    ],
  },
  {
    name: "Bob",
    type: "Forex Trader",
    traders: "3 Traders",
    profileImage: "/Profile3.png",
    tableData: [
      {
        name: "Trade 1",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "124,670",
        carbs: "3x",
        protein: "21 Days",
        status: "completed",
      },
      {
        name: "Trade 2",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "100, 767",
        carbs: "2x",
        protein: "21 Days",
        status: "pending",
      },
    ],
  },
];

const formatAddress = (address: String) => {
  return address.length > 10
    ? `${address.substring(0, 4)}...${address.substring(address.length - 4)}`
    : address;
};

// TODO: Replace with real data when available
const defaultAddress = "0x32be343b94f860124dc4fee278fdcbd38c102d88";
const defaultPhoto = "/profilephoto.jpg";

const Shillers = () => {
  const [selectedShiller, setSelectedShiller] = useState<ShillerInfo | null>(
    null
  );

  const {
    loading: tradesLoading,
    error: tradesError,
    data: tradesData,
    refetch: refetchTrades,
  } = useQuery<{ copyTrades: ICopyTrade[] }>(COPY_TRADES_QUERY, {
    variables: {},
  });

  // Log for debug purposes
  useEffect(() => {
    if (tradesLoading) {
      console.log("Loading trades...");
    } else if (tradesError) {
      console.error("Error fetching trades:", tradesError);
    } else if (tradesData) {
      console.log("Fetched trades data:", tradesData.copyTrades);
    }
  }, [tradesLoading, tradesError, tradesData]);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Refetching trades...");
      refetchTrades();
      console.log("Refetched trades.", tradesData);
    }, 100000 * 60); //100 minutes
    return () => clearInterval(interval);
  }, [refetchTrades]);

  // Aggregate unique trader names and their related data
  const shillerInfoArray: ShillerInfo[] = tradesData?.copyTrades?.reduce(
    (uniqueTraders: ShillerInfo[], trade: ICopyTrade) => {
      const existingTrader = uniqueTraders.find(
        (trader) => trader.name === trade.trader.name
      );

      if (!existingTrader) {
        uniqueTraders.push({
          name: trade.trader.name,
          profileImage: defaultPhoto,
          traders: trade.trader.followers,
          tableData: [
            {
              name: `${trade.user.firstName} ${trade.user.lastName}`,
              calories: defaultAddress,
              fat: trade.amount,
              carbs: trade.leverage,
              protein: trade.period,
            },
          ],
        });
      } else {
        existingTrader.tableData.push({
          name: `${trade.user.firstName} ${trade.user.lastName}`,
          calories: defaultAddress,
          fat: trade.amount,
          carbs: trade.leverage,
          protein: trade.period,
        });
      }

      return uniqueTraders;
    },
    []
  ) || [];

  const [selectedTab, setSelectedTab] = useState<number>(0);

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };

  const getFilteredTableData = () => {
    if (!selectedShiller) return [];
    switch (selectedTab) {
      case 0:
        return selectedShiller.tableData.filter(
          (trade) => trade.status === "pending"
        );
      case 1:
        return selectedShiller.tableData.filter(
          (trade) => trade.status === "ongoing"
        );
      case 2:
        return selectedShiller.tableData.filter(
          (trade) => trade.status === "completed"
        );
      default:
        return selectedShiller.tableData;
    }
  };

  const countTradesByStatus = (status: string) => {
    return selectedShiller
      ? selectedShiller.tableData.filter((trade) => trade.status === status)
          .length
      : 0;
  };

  const CustomBadge = ({ count }: { count: number }) => (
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
    ) : null
  );

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Top Shillers</ShillerTitle>
          {shillerInfoArray.length === 0 && (
            <p>No shillers found. Maybe try adding some!</p>
          )}
          {shillerInfoArray.map((shiller, index) => (
            <ShillerCard
              key={index}
              onClick={() => setSelectedShiller(shiller)}
              style={{
                cursor: "pointer",
                backgroundColor:
                  selectedShiller?.name === shiller.name ? "#131316" : "",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              <ShillerData>
                <Image
                  src={shiller.profileImage}
                  height={50}
                  width={50}
                  alt="profile"
                />
                <Box>
                  <ShillerName>{shiller.name}</ShillerName>
                  <ShillerType>{shiller.traders} traders</ShillerType>
                </Box>
              </ShillerData>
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

          <Box
            sx={{
              width: "100%",
              overflowY: "auto",
              height: "auto",
              display: "flex",
              flexDirection: "column",
              flex: 1,
              scrollbarColor: "#232329",
              "&::-webkit-scrollbar": {
                width: "0",
                backgroundColor: "#2C2E33",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#232329",
                borderRadius: "3px",
                "&:hover": {
                  backgroundColor: "#81C784",
                },
              },
            }}
          >
            {selectedShiller && (
              <Box
                sx={{
                  color: "#fff",
                  width: "100%",
                  "& th": {
                    color: "#6C7293",
                    borderBottomColor: "#fff",
                  },
                  "& td": {
                    color: "#fff",
                    borderBottomColor: "#fff",
                  },
                }}
              >
                <TableContainer>
                  <Table sx={{}} aria-label="simple table">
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
                          key={index}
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
                              src={defaultPhoto}
                              height={30}
                              width={30}
                              alt=""
                              style={{ borderRadius: "50%" }}
                            />
                            {row.name}
                          </TableCell>
                          <TableCell
                            align="center"
                            style={{
                              color: "#fff",
                              borderBottomColor: "#2C2E33",
                              fontFamily: "DM Sans",
                              fontWeight: "400",
                              fontSize: "14px",
                              cursor: "pointer",
                            }}
                            onClick={() =>
                              navigator.clipboard.writeText(row.calories)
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
                                {formatAddress(row.calories)}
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
                            $ {row.fat}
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
                            {row.carbs}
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
                            {row.protein}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}
          </Box>
        </ShillerTable>
      </ShillerWrapper>
    </ShillerContainer>
  );
};

export default Shillers;
