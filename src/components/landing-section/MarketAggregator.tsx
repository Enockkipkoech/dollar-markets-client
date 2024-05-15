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
import { FormControl, InputLabel, NativeSelect } from "@mui/material";

// import { StaticImageData } from "next/image";

export default function MarketAggregator() {
  const [activeTab, setActiveTab] = useState("kenya");

  const Data = [
    { id: 1, name: "kenya", title: "Kenya", icon: "/landing/kenya.svg" },
    { id: 2, name: "uganda", title: "Uganda", icon: "/landing/uganda.svg" },
    { id: 3, name: "rwanda", title: "Rwanda", icon: "/landing/rwanda.svg" }
  ];

  const rowsData = [
    {
      kenya: [
        {
          id: 1,
          icon: "/landing/bank.svg",
          bank: "KCB",
          sell: "108.00",
          buy: "107.00",
          monthly: "133.05%",
          chart: "/traders/graphs.svg",
          date: "12/09/2021"
        },
        {
          id: 2,
          icon: "/landing/kenya.svg",
          bank: "Equity Bank",
          sell: "108.00",
          buy: "107.00",
          monthly: "7%",
          chart: "/traders/graphs.svg",
          date: "12/09/2021"
        }
      ]
    },
    {
      uganda: [
        {
          id: 1,
          icon: "/landing/kenya.svg",
          bank: "ug",
          sell: "108.00",
          buy: "107.00",
          monthly: "6%",
          chart: "/traders/graphs.svg",
          date: "12/09/2021"
        },
        {
          id: 2,
          icon: "/landing/kenya.svg",
          bank: "Equity",
          sell: "108.00",
          buy: "107.00",
          monthly: "5%",
          chart: "/traders/graphs.svg",
          date: "12/09/2021"
        }
      ]
    },
    {
      rwanda: [
        {
          id: 1,
          icon: "/landing/kenya.svg",
          bank: "rwanda",
          sell: "108.00",
          buy: "107.00",
          monthly: "4%",
          chart: "/traders/graphs.svg",
          date: "12/09/2021"
        },
        {
          id: 2,
          icon: "/landing/kenya.svg",
          bank: "Equity",
          sell: "10.00",
          buy: "107.00",
          monthly: "4%",
          chart: "/traders/graphs.svg",
          date: "12/09/2021"
        }
      ]
    }
  ];

  const getDataByActiveTab = () => {
    // Filter data based on activeTab
    const data: any = rowsData.filter((item: any) => item[activeTab]);
    if (activeTab) {
      if (activeTab === "kenya") return data[0]?.kenya;
      if (activeTab === "uganda") return data[0]?.uganda;
      if (activeTab === "rwanda") return data[0]?.rwanda;
    }
  };

  // console.log(getDataByActiveTab(), activeTab);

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
                src={item.icon.toString()}
                alt="country"
                style={{ width: "11px", height: "11px" }}
              />
              {item.title}
            </CountryBtn>
          ))}
        </Box>
        {/* <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: "13px",
            fontWeight: "500",
            color: "#6C6C6C",
            padding: "0 4px"
          }}
        >
          Bank
          <img
            src="/landing/drop.svg"
            alt="drop"
            style={{ width: "11px", height: "8px" }}
          />
        </Box> */}
        <Box sx={{ minWidth: 50 }}>
          <FormControl fullWidth>
            {/* <InputLabel variant="standard" htmlFor="uncontrolled-native">
              Bank
            </InputLabel> */}
            <NativeSelect
              defaultValue={10}
              inputProps={{
                name: "Bank",
                id: "uncontrolled-native"
              }}
            >
              <option value={10}>Bank</option>
              <option value={20}>Forex</option>
              <option value={30}>FintechApp</option>
              <option value={30}>DigitalMarket</option>
            </NativeSelect>
          </FormControl>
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
        {activeTab === "kenya" && <TableContent data={getDataByActiveTab()} />}
        {activeTab === "uganda" && <TableContent data={getDataByActiveTab()} />}
        {activeTab === "rwanda" && <TableContent data={getDataByActiveTab()} />}
      </Box>
    </TableWrapper>
  );
}

const TableContent = ({ data }: { data: any }) => {
  return (
    <>
      <TableContainer component={Paper}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "#0063F5" }}>Icon</TableCell>
              <TableCell
                align="left"
                scope="row"
                sx={{
                  color: "#0063F5",
                  gap: "2px"
                }}
              >
                Bank <img src="/landing/arrows.svg" alt="arrows" />
              </TableCell>
              <TableCell
                align="left"
                scope="row"
                sx={{
                  gap: "2px",
                  color: "#0063F5"
                }}
              >
                <Box sx={{ width: "70px" }}>
                  Sell($) <img src="/landing/arrows.svg" alt="arrows" />
                </Box>
              </TableCell>
              <TableCell sx={{ color: "#0063F5" }}>
                Buy <img src="/landing/arrows.svg" alt="arrows" />
              </TableCell>
              <TableCell sx={{ color: "#0063F5" }}>
                <Box sx={{ width: "100px" }}>
                  Monthly($) <img src="/landing/arrows.svg" alt="arrows" />
                </Box>
              </TableCell>
              <TableCell sx={{ color: "#0063F5" }}>
                Chart <img src="/landing/arrows.svg" alt="arrows" />
              </TableCell>
              <TableCell sx={{ color: "#0063F5" }}>
                Date <img src="/landing/arrows.svg" alt="arrows" />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((row: any, index: any) => (
              <TableRow
                key={index}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <img src={row.icon.toString()} alt="icon" />
                </TableCell>
                <TableCell align="left" scope="row">
                  <Box
                    sx={{
                      display: "flex",
                      width: "100px",
                      color: "#647082"
                    }}
                  >
                    {row.bank}
                  </Box>
                </TableCell>
                <TableCell align="left" sx={{ color: "#647082" }}>
                  {row.sell}
                </TableCell>
                <TableCell align="left" sx={{ color: "#647082" }}>
                  {row.buy}
                </TableCell>
                <TableCell align="left" sx={{ color: "#647082" }}>
                  {row.monthly}
                </TableCell>
                <TableCell component="th" scope="row">
                  <img
                    src={row.chart.toString()}
                    alt="icon"
                    style={{ color: "#0063F5" }}
                  />
                </TableCell>
                <TableCell align="left" sx={{ color: "#647082" }}>
                  {row.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};
