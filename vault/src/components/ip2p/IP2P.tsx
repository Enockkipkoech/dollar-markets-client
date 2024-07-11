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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";

interface TableData {
  name: string;
  orderNo: string;
  fat: string;
  carbs: string;
  protein: string;
  date: string;
  status: string;
}

interface ShillerInfo {
  tableData: TableData[];
}

const shillerInfoArray: ShillerInfo[] = [
  {
    tableData: [
      {
        name: "Jav Kirui",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Pending",
      },
      {
        name: "Michelle",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Approved",
      },
      {
        name: "Kimuzi",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Rejected",
      },
      {
        name: "Allan",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Pending",
      },
      {
        name: "Oscar",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Approved",
      },
      {
        name: "GrandP'",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Approved",
      },
      {
        name: "Oscar",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Approved",
      },
      {
        name: "GrandP'",
        orderNo: "#7365",
        fat: "Fixed",
        carbs: "USDT",
        protein: "KES",
        date: "7 July 2024",
        status: "Approved",
      },
    ],
  },
];

const IP2P = () => {
  const [selectedShiller, setSelectedShiller] = useState<ShillerInfo | null>(
    shillerInfoArray[0]
  );

  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const toggleRowSelection = (name: string) => {
    if (selectedRows.includes(name)) {
      setSelectedRows(selectedRows.filter((row) => row !== name));
    } else {
      setSelectedRows([...selectedRows, name]);
    }
  };

  const toggleAllRowsSelection = () => {
    const allNames = selectedShiller?.tableData.map((row) => row.name) || [];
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
                            color: "#6C7293",
                            fontFamily: "DM Sans",
                            fontWeight: "500",
                            fontSize: "14px",
                            borderBottomColor: "#2C2E33",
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
                            <input
                              type="checkbox"
                              checked={
                                selectedRows.length ===
                                selectedShiller?.tableData.length
                              }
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
                            />
                            {selectedRows.length ===
                              selectedShiller?.tableData.length && (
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
                            )}
                          </label>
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
                          Client Name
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
                          Order No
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
                          Price Type&nbsp;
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
                          Asset&nbsp;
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
                          Fiat&nbsp;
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
                          Date&nbsp;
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
                          Status&nbsp;
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedShiller.tableData.map((row) => (
                        <TableRow
                          key={row.name}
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
                              <input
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
                              />
                              {selectedRows.includes(row.name) && (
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
                              )}
                            </label>
                          </TableCell>
                          <TableCell
                            align="center"
                            scope="row"
                            style={{
                              color: "#6C7293",
                              borderBottomColor: "#2C2E33",
                              fontFamily: "DM Sans",
                              fontWeight: "400",
                              fontSize: "14px",
                              gap: "7px",
                            }}
                          >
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
                              {row.name}
                            </Box>
                          </TableCell>
                          <TableCell
                            align="center"
                            style={{
                              color: "#6C7293",
                              borderBottomColor: "#2C2E33",
                              fontFamily: "DM Sans",
                              fontWeight: "400",
                              fontSize: "14px",
                            }}
                          >
                            {row.orderNo}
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
                            {row.fat}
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
                            {row.date}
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
                            <StatusBtn
                              style={{
                                ...getStatusStyles(row.status),
                                background: "transparent",
                              }}
                            >
                              {row.status}
                            </StatusBtn>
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
      </IP2PWrapper>
    </IP2PContainer>
  );
};

export default IP2P;
