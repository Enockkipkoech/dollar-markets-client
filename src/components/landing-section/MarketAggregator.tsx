import { CountryBtn, FlexRow, TableWrapper } from "@/styles/landing-styles";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import arrow from "../../../public/landing/arrows.svg";
import { StaticImageData } from "next/image";

type CountryData = {
  id: number;
  name: string;
  title: string;
}[];
interface TableData {
  icon: StaticImageData;
  bank: string;
  sel: number;
  buy: number;
  month: number;
  chart: string;
  date: string;
}
[];
export default function MarketAggregator() {
  const [activeTab, setActiveTab] = useState<string>("kenya");

  const rows: TableData[] = [
    {
      icon: arrow,
      bank: "CBK",
      sel: 6.0,
      buy: 24,
      month: 4.0,
      chart: "chrt",
      date: "12/5/2024"
    },
    {
      icon: arrow,
      bank: "Equity",
      sel: 6.0,
      buy: 24,
      month: 4.0,
      chart: "chart",
      date: "12/5/2024"
    }
  ];
  const Data: CountryData = [
    {
      id: 1,
      name: "kenya",
      title: "Kenya"
    },
    {
      id: 2,
      name: "uganda",
      title: "Uganda"
    },
    {
      id: 3,
      name: "rwanda",
      title: "Rwanda"
    }
  ];
  return (
    <TableWrapper>
      <FlexRow style={{ width: "100%" }}>
        <Box
          sx={{
            width: "201px",
            display: "flex",
            alignItems: "center",
            gap: "5px"
          }}
        >
          {Data.map((item) => (
            <CountryBtn
              key={item.id}
              className={activeTab === item.name ? "active" : ""}
              onClick={() => setActiveTab(item.name)}
            >
              <img
                src="/landing/kenya.svg"
                alt="country"
                style={{ width: "10px", height: "10px" }}
              />{" "}
              {item.title}
            </CountryBtn>
          ))}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: "11px",
            fontWeight: "500",
            color: "#6C6C6C",
            padding: "0 4px"
          }}
        >
          Bank
          <img
            src="/landing/drop.svg"
            alt="drop"
            style={{ width: "10px", height: "6px" }}
          />
        </Box>
      </FlexRow>
      <Box
        sx={{
          overflowX: "auto",
          width: "100%",
          "&::-webkit-scrollbar": {
            display: "none"
          }
        }}
      >
        {activeTab === "kenya" && (
          <>
            <TableContainer component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Icon</TableCell>
                    <TableCell>Bank</TableCell>
                    <TableCell
                      align="right"
                      sx={{ display: "flex", alignItems: "center", gap: "2px" }}
                    >
                      {/* <img src="/landing/kenya" alt="arrows" /> */}
                    |  Sell
                    </TableCell>
                    <TableCell align="right">Buy</TableCell>
                    <TableCell align="right">Month</TableCell>
                    <TableCell align="right">Chart</TableCell>
                    <TableCell align="right">Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow
                      key={row.bank}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        <img src={row.icon.toString()} alt="icon" />
                      </TableCell>{" "}
                      <TableCell align="right">{row.bank}</TableCell>
                      <TableCell align="right">{row.sel}</TableCell>
                      <TableCell align="right">{row.buy}</TableCell>
                      <TableCell align="right">{row.month}</TableCell>
                      <TableCell align="right">{row.chart}</TableCell>
                      <TableCell align="right">{row.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
        {activeTab === "uganda" && (
          <>
            <Box>Yes there</Box>
          </>
        )}
        {activeTab === "rwanda" && <></>}
      </Box>
    </TableWrapper>
  );
}
