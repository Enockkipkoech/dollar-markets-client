import {
  ShillerTable,
  ShillerTableContent,
  TableTitle,
} from "@/styles/CopyTrading/Shillers-styles";
import {
  IP2PContainer,
  IP2PWrapper,
  StatusBtn,
} from "@/styles/ip2p/ip2p-styles";
import {
  Box,
  Button,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { ADVERTSIMENTS__QUERY } from "@/queries/ip2p";

interface TableData {
  name: string;
  side: string;
  asset: string;
  fiat: string;
  rate: string;
  limit: string;
  available: string;
  paymentMethod: string;
  status: string;
  date: string;
}

const tableData = [
  {
    name: "John Doe",
    side: "Buy",
    asset: "USDT",
    fiat: "KES",
    rate: "1.5",
    limit: "1000",
    available: "500",
    paymentMethod: "Paypal",
    status: "Pending",
    date: "12/12/2021",
  },
  {
    name: "John Doe",
    side: "Buy",
    asset: "USDT",
    fiat: "KES",
    rate: "1.5",
    limit: "1000",
    available: "500",
    paymentMethod: "Paypal",
    status: "Approved",
    date: "12/12/2021",
  },
  {
    name: "John Doe",
    side: "Sell",
    asset: "USDC",
    fiat: "USD",
    rate: "1.5",
    limit: "1000",
    available: "500",
    paymentMethod: "Paypal",
    status: "Rejected",
    date: "12/12/2021",
  },
];

const IP2P = () => {
  const [selectedShiller, setSelectedShiller] = useState([]);

  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const toggleRowSelection = (name: string) => {
    if (selectedRows.includes(name)) {
      setSelectedRows(selectedRows.filter((row) => row !== name));
    } else {
      setSelectedRows([...selectedRows, name]);
    }
  };

  const toggleAllRowsSelection = () => {
    const allNames = tableData.map((row) => row.name) || [];
    if (selectedRows.length === allNames.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(allNames);
    }
  };

  const getStatusStyles = (status: string) => {
    let color = "#6C7293";
    let borderColor = "#6C7293";

    switch (status) {
      case "Approved":
        color = "#00D25B";
        borderColor = "#00D25B";
        break;
      case "Pending":
        color = "#FFAB00";
        borderColor = "#FFAB00";
        break;
      case "Rejected":
        color = "#FC424A";
        borderColor = "#FC424A";
        break;
    }

    return { color, borderColor };
  };

  const {
    data: Ads,
    refetch: refetchAds,
    loading: isLoading,
  } = useQuery(ADVERTSIMENTS__QUERY);

  console.log(Ads?.ads);

  //refetch after every 1 minute
  useEffect(() => {
    const interval = setInterval(() => {
      refetchAds();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchAds]);

  return (
    <IP2PContainer>
      <IP2PWrapper>
        <ShillerTable>
          <ShillerTableContent>
            <TableTitle>Order Status</TableTitle>
          </ShillerTableContent>
          <Box
            sx={{
              width: "100%",
              overflowY: "auto",
              maxHeight: "43vh",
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
            {/* {selectedShiller && ( */}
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
                <Table
                  aria-label="simple table"
                  sx={{
                    td: {
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    },
                    th: {
                      color: "#6C7293",
                      fontFamily: "DM Sans",
                      fontWeight: "500",
                      fontSize: "14px",
                      borderBottomColor: "#2C2E33",
                    },
                  }}
                >
                  <TableHead
                    sx={{
                      position: "sticky",
                      top: 0,
                      zIndex: 1,
                    }}
                  >
                    <TableRow>
                      <TableCell
                        style={{
                          width: "10px",
                          cursor: "pointer",
                        }}
                        onClick={toggleAllRowsSelection}
                      >
                        <label
                          style={{
                            position: "relative",
                            display: "inline-block",
                            width: "20px",
                            height: "20px",
                            borderRadius: "4px",
                            backgroundColor: "#2C2E33",
                            marginRight: "10px",
                          }}
                        >
                          {/* <input
                            type="checkbox"
                            checked={selectedRows.length === tableData.length}
                            onChange={toggleAllRowsSelection}
                            style={{
                              appearance: "none",
                              width: "100%",
                              height: "100%",
                              borderRadius: "4px",
                              position: "absolute",
                              top: "0",
                              left: "0",
                              zIndex: 1,
                              opacity: 0,
                              cursor: "pointer",
                            }}
                          /> */}
                          {/* {selectedRows.length === tableData.length && (
                            <span
                              style={{
                                position: "absolute",
                                top: "4px",
                                left: "6px",
                                width: "5px",
                                height: "10px",
                                border: "solid white",
                                borderWidth: "0 2px 2px 0",
                                transform: "rotate(45deg)",
                                zIndex: 2,
                              }}
                            />
                          )} */}
                        </label>
                      </TableCell>
                      <TableCell align="center">Client Name</TableCell>
                      <TableCell align="center">Side</TableCell>
                      <TableCell align="center">Asset</TableCell>
                      <TableCell align="center">Fiat</TableCell>
                      <TableCell align="center">Rate</TableCell>
                      <TableCell align="center">Limit</TableCell>
                      <TableCell align="center">Available</TableCell>
                      <TableCell align="center">Date</TableCell>
                      <TableCell align="center">Payment Method</TableCell>
                      <TableCell align="center">Status</TableCell>
                      <TableCell align="center">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {Ads?.ads.map((row: any, index: number) => (
                      <TableRow
                        key={index}
                        sx={{
                          "&:last-child td, &:last-child th": {
                            borderBottom: "none",
                          },
                        }}
                      >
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
                        >
                          <label
                            style={{
                              position: "relative",
                              display: "inline-block",
                              width: "20px",
                              height: "20px",
                              borderRadius: "4px",
                              backgroundColor: "#2C2E33",
                              marginRight: "10px",
                            }}
                          >
                            {/* <input
                                type="checkbox"
                                checked={selectedRows.includes(row.name)}
                                onChange={() => toggleRowSelection(row.name)}
                                style={{
                                  appearance: "none",
                                  width: "100%",
                                  height: "100%",
                                  borderRadius: "4px",
                                  position: "absolute",
                                  top: "0",
                                  left: "0",
                                  zIndex: 1,
                                  opacity: 0,
                                  cursor: "pointer",
                                }}
                              /> */}
                            {/* {selectedRows.includes(row.name) && (
                                <span
                                  style={{
                                    position: "absolute",
                                    top: "4px",
                                    left: "6px",
                                    width: "5px",
                                    height: "10px",
                                    border: "solid white",
                                    borderWidth: "0 2px 2px 0",
                                    transform: "rotate(45deg)",
                                    zIndex: 2,
                                  }}
                                />
                              )} */}
                          </label>
                        </TableCell>
                        <TableCell align="center" scope="row">
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >
                            <Image
                              src="/Profile2.png"
                              height={30}
                              width={30}
                              alt=""
                              style={{ borderRadius: "50%" }}
                            />
                            {row.advertiser.firstName}
                          </Box>
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{
                            color:
                              row.side.toLowerCase() === "buy"
                                ? "#00D25B"
                                : "#FC424A",
                          }}
                        >
                          {row.side}
                        </TableCell>

                        <TableCell align="center">{row.coin.symbol}</TableCell>
                        <TableCell align="center">{row.fiat.symbol}</TableCell>
                        <TableCell align="center">{row.price}</TableCell>
                        <TableCell align="center">{row.limit}</TableCell>
                        <TableCell align="center">{row.available}</TableCell>
                        <TableCell align="center">{row.updatedAt}</TableCell>
                        <TableCell align="center">
                          {row.paymentMethods.map(
                            (paymentMethod: any, index: number) => (
                              <>
                                <Box
                                  sx={{
                                    dispaly: "flex",
                                    flexDirection: "column",
                                  }}
                                >
                                  <span>{paymentMethod.name}</span>
                                </Box>
                              </>
                            )
                          )}
                        </TableCell>

                        <TableCell align="center">
                          <StatusBtn
                            style={{
                              ...getStatusStyles(
                                row.isApproved ? "Approved" : "Pending"
                              ),
                              background: "transparent",
                            }}
                          >
                            {row.isApproved ? "Approved" : "Pending"}
                          </StatusBtn>
                        </TableCell>
                        <TableCell align="center" style={{}}>
                          <ActionBox>
                            {row.isApproved === true ? (
                              <ActionBtn
                                sx={{
                                  color: "#FC424A",
                                  border: "1px solid #FC424A",
                                }}
                              >
                                cancel !
                              </ActionBtn>
                            ) : (
                              <ActionBtn>Approve</ActionBtn>
                            )}
                          </ActionBox>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
            {/* )} */}
          </Box>
        </ShillerTable>
      </IP2PWrapper>
    </IP2PContainer>
  );
};

export default IP2P;

const ActionBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
}));

const ActionBtn = styled(Button)(() => ({
  background: "transparent",
  color: "#fff",
  border: "1px solid #6C7293",
  borderRadius: "4px",
  padding: "5px 10px",
  marginBottom: "5px",
  fontSize: "14px",
  fontFamily: "DM Sans",
  fontWeight: 400,
  "&:hover": {
    background: "#2C2E33",
  },
}));
