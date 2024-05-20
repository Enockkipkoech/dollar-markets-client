import React, { useEffect, useState } from "react";
import {
  CountryBtn,
  FlexRow,
  MarketAggText,
  TableWrapper,
  TimeTypo
} from "@/styles/landing-styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { FormControl, InputLabel, NativeSelect } from "@mui/material";
import Image from "next/image";
import { GET_RATES_BY_CATEGORY, GET_RATE_CATEGORIES } from "@/queries/rates";
import { useQuery } from "@apollo/client";

export default function MarketAggregator() {
  const [activeTab, setActiveTab] = useState("kenya");
  const { data: rateCategories, refetch: refetchRateCategories } =
    useQuery(GET_RATE_CATEGORIES);
  const [categories, setCategories] = useState([]);
  const [rateProviders, setRateProviders] = useState([]);
  const [activeRateCategoryId, setActiveRateCategoryId] = useState(0);

  const { data: rateProvidersFiltered, refetch: refetchRates } = useQuery(
    GET_RATES_BY_CATEGORY,
    {
      variables: { id: activeRateCategoryId }
    }
  );
  const [rates, setRates] = useState([]);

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

  useEffect(() => {
    if (rateCategories && rateCategories.rateCategories) {
      setCategories(rateCategories.rateCategories);
    }

    if (rateProvidersFiltered && rateProvidersFiltered.rateProvidersFiltered) {
      setRates(rateProvidersFiltered.rateProvidersFiltered);
    }

    console.log("cat", rateCategories);
    console.log("rates", rates);
  }, [rateCategories, activeRateCategoryId]);

  const getDataByActiveTab = () => {
    // Filter data based on activeTab
    const data: any = rowsData.filter((item: any) => item[activeTab]);
    if (activeTab) {
      if (activeTab === "kenya") return data[0]?.kenya;
      if (activeTab === "uganda") return data[0]?.uganda;
      if (activeTab === "rwanda") return data[0]?.rwanda;
    }
  };

  const getAllRates = async () => {
    try {
      // const response = await rates();
      // console.log("response", response);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  useEffect(() => {
    if (rateCategories && rateCategories.rateCategories) {
      setCategories(rateCategories.rateCategories);
    }

    if (categories && categories.length > 0) {
      categories.map((category: any) => {
        if (category.name === "Bank") {
          setActiveRateCategoryId(category.id);
        }
      });
    }

    console.log("activeRateCategoryId", activeRateCategoryId);

    if (rateProvidersFiltered && rateProvidersFiltered.rateProvidersFiltered) {
      setRates(rateProvidersFiltered.rateProvidersFiltered);
    }

    if (rateProvidersFiltered && rateProvidersFiltered.rateProvidersFiltered) {
      setRateProviders(rateProvidersFiltered.rateProvidersFiltered);
    }

    console.log("cat", rateCategories);
    console.log("rates", rates);
    console.log("rateProviders", rateProviders);
  }, [rateCategories, activeRateCategoryId, rateProvidersFiltered]);

  return (
    <>
      <FlexRow style={{ marginTop: "20px" }}>
        <MarketAggText>Market Aggregator</MarketAggText>
        <TimeTypo>Last updated:</TimeTypo>
      </FlexRow>
      <TableWrapper sx={{ boxShadow: 2, paddingY: "15px" }}>
        <FlexRow style={{ width: "100%" }}>
          <Box
            sx={{
              width: "220px",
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
                <Image
                  src={item.icon.toString()}
                  alt="country"
                  width={11}
                  height={11}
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
          <Box sx={{ minWidth: 50, textAlign: "center" }}>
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
                {categories ? (
                  categories.map((rateCategory: any) => {
                    return (
                      <option key={rateCategory.id} value={rateCategory.name}>
                        {rateCategory.name}
                      </option>
                    );
                  })
                ) : (
                  <option value={1}>jay</option>
                )}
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
          {/* TODO: map through countries */}
          {activeTab === "kenya" && <TableContent data={rateProviders} />}
          {activeTab === "uganda" && <TableContent data={rateProviders} />}
        </Box>
      </TableWrapper>
    </>
  );
}

const commonCellStyle = {
  color: "#0063F5",
  fontSize: "12px",
  fontWeight: "500",
  fontFamily: "Inter",
  gap: "2px"
};

const TableContent = ({ data }: { data: any }) => {
  const formatTimestamp = (timestamp: any) => {
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString();
  };
  return (
    <>
      <TableContainer component={Paper}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell sx={commonCellStyle}>Icon</TableCell>
              <TableCell align="left" scope="row" sx={commonCellStyle}>
                Bank
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </TableCell>
              <TableCell align="left" scope="row" sx={commonCellStyle}>
                <Box sx={{ width: "70px" }}>
                  Sell($){" "}
                  <Image
                    src="/landing/arrows.svg"
                    alt="arrows"
                    height={10}
                    width={12}
                  />
                </Box>
              </TableCell>
              <TableCell sx={commonCellStyle}>
                Buy{" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </TableCell>
              <TableCell sx={commonCellStyle}>
                <Box sx={{ width: "100px" }}>
                  Monthly($){" "}
                  <Image
                    src="/landing/arrows.svg"
                    alt="arrows"
                    height={10}
                    width={12}
                  />
                </Box>
              </TableCell>
              <TableCell sx={commonCellStyle}>
                Chart{" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </TableCell>
              <TableCell sx={commonCellStyle}>
                Date{" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data &&
              data?.map((row: any, index: any) => (
                <TableRow
                  key={index}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    <Image
                      src={row.icon.toString()}
                      alt="icon"
                      height={20}
                      width={20}
                    />
                  </TableCell>
                  <TableCell align="left" scope="row">
                    <Box
                      sx={{
                        ...commonCellStyle,
                        color: "#647082",
                        width: "100px"
                      }}
                    >
                      {row.name}
                    </Box>
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      ...commonCellStyle,
                      color: "#647082",
                      width: "100px"
                    }}
                  >
                    {row.rates[0] && row.rates[0].sell}
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      ...commonCellStyle,
                      color: "#647082",
                      width: "100px"
                    }}
                  >
                    {row.rates[0] && row.rates[0].buy}
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      ...commonCellStyle,
                      color: "#647082",
                      width: "100px"
                    }}
                  >
                    {row.monthly}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    <Image
                      src="/traders/graphs.svg"
                      alt="icon"
                      style={{ color: "#0063F5" }}
                      height={30}
                      width={70}
                    />
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      ...commonCellStyle,
                      color: "#647082",
                      width: "100px"
                    }}
                  >
                    {row.rates[0] && formatTimestamp(row.rates[0].updatedAt)}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};
