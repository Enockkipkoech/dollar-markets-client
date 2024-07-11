import React, { useState } from "react";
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
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import Image from "next/image";

interface TableData {
  name: string;
  calories: string;
  fat: string;
  carbs: string;
  protein: string;
}

interface ShillerInfo {
  name: string;
  type: string;
  traders: string;
  profileImage: string;
  tableData: TableData[];
}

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
      },
      {
        name: "Michelle",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
      },
      {
        name: "Kimuzi",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
      },
      {
        name: "Allan",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
      },
      {
        name: "Oscar",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
      },
      {
        name: "GrandP'",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
      },
      {
        name: "Gamer",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
      },
      {
        name: "Bit-Guy",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
      },
      {
        name: "Carol",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "99,202",
        carbs: "3x",
        protein: "21 Days",
      },
      {
        name: "Tryda",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "120,898",
        carbs: "2x",
        protein: "21 Days",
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
      },
      {
        name: "Trade 2",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "164,990",
        carbs: "2x",
        protein: "21 Days",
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
      },
      {
        name: "Trade 2",
        calories: "0x32be343b94f860124dc4fee278fdcbd38c102d88",
        fat: "100, 767",
        carbs: "2x",
        protein: "21 Days",
      },
    ],
  },
];
function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

const formatAddress = (address: String) => {
  return address.length > 10
    ? `${address.substring(0, 4)}...${address.substring(address.length - 4)}`
    : address;
};

const Shillers = () => {
  const [selectedShiller, setSelectedShiller] = useState<ShillerInfo | null>(
    shillerInfoArray[0]
  );

  return (
    <ShillerContainer>
      <ShillerWrapper>
        <ShillerContent>
          <ShillerTitle>Top Shillers</ShillerTitle>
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
                  <ShillerType>{shiller.type}</ShillerType>
                </Box>
              </ShillerData>
              <ShillerTrader>{shiller.traders}</ShillerTrader>
            </ShillerCard>
          ))}
        </ShillerContent>
        <ShillerTable>
          <ShillerTableContent>
            <TableTitle>Traders</TableTitle>
            <TableBtn>Invest</TableBtn>
          </ShillerTableContent>
          <Box
            sx={{
              width: "100%",
              overflowY: "auto",
              maxHeight: "43vh",
              display: "flex",
              flexDirection: "column",
              flex: 1,
            //   scrollbarWidth: "thin",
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
                            {row.name}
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
