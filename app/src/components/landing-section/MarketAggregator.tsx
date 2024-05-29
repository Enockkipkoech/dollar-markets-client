import React, { ChangeEvent, useEffect, useState } from "react";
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
import { Button, FormControl, NativeSelect } from "@mui/material";
import Image from "next/image";
import {
  GET_RATES_BY_CATEGORY,
  GET_RATE_CATEGORIES,
  GET_RATE_PROVIDERS
} from "@/queries/rates";
import { useQuery } from "@apollo/client";
import Skeletone from "./skeletone";
import ErrorContent from "./errorContent";

interface RateCategory {
  id: number;
  name: string;
}

interface Rate {
  sell: number;
  buy: number;
  updatedAt: string;
}

interface RateProvider {
  id: string;
  name: string;
  icon?: string;
  rates: Rate[];
  monthly: number;
}

interface MarketAggregatorProps {}

const MarketAggregator: React.FC<MarketAggregatorProps> = () => {
  const [activeTab, setActiveTab] = useState("kenya");
  const [selectedCategory, setSelectedCategory] = useState<string>("Bank");
  const [activeCountry, setActiveCountry] = useState("kenya");
  const [activeRateCategoryId, setActiveRateCategoryId] = useState<
    string | null
  >(null);

  const [categories, setCategories] = useState<RateCategory[]>([]);
  const [rates, setRates] = useState([]);

  const {
    data: rateCategories,
    loading: loadingCategories,
    error: errorCategories
  } = useQuery(GET_RATE_CATEGORIES);

  const {
    data: rateProvidersFiltered,
    refetch: refetchRates,
    loading: loadingRates,
    error: errorRates
  } = useQuery(GET_RATES_BY_CATEGORY, {
    variables: { rateCategoryId: activeRateCategoryId, country: activeCountry },
    skip: activeRateCategoryId === null
  });

  const { data: rateProviders, refetch: refetchRateProviders } = useQuery(
    GET_RATE_PROVIDERS,
    {
      variables: { rateCategoryId: activeRateCategoryId },
      skip: activeRateCategoryId === null
    }
  );

  const Data = [
    { id: 1, name: "kenya", title: "Kenya", icon: "/landing/kenya.svg" },
    { id: 2, name: "uganda", title: "Uganda", icon: "/landing/uganda.svg" },
    { id: 3, name: "rwanda", title: "Rwanda", icon: "/landing/rwanda.svg" }
  ];

  useEffect(() => {
    if (rateCategories && rateCategories.rateCategories) {
      const categories = rateCategories.rateCategories;
      setCategories(categories);

      const defaultCategory = categories.find(
        (category: any) => category.name === "Bank"
      );
      if (defaultCategory) {
        setActiveRateCategoryId(defaultCategory.id);
      }
    }
  }, [rateCategories]);
  console.log("rateProvidersFiltered", rateProvidersFiltered);

  useEffect(() => {
    if (rateProvidersFiltered && rateProvidersFiltered.rateProvidersFiltered) {
      setRates(rateProvidersFiltered.rateProvidersFiltered);
    }
  }, [rateProvidersFiltered]);

  useEffect(() => {
    if (activeRateCategoryId !== null) {
      refetchRates();
      refetchRateProviders();
    }
  }, [activeRateCategoryId, refetchRates, refetchRateProviders]);

  if (loadingCategories || loadingRates) {
    return <Skeletone />;
  }

  if (errorCategories || errorRates) {
    return <ErrorContent />;
  }

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const newCategory = event.target.value;
    setSelectedCategory(newCategory);

    const selectedCategory: any = categories.find(
      (category: any) => category.name === newCategory
    );
    if (selectedCategory) {
      setActiveRateCategoryId(selectedCategory.id);
    }
  };

  function getCurrentTimeWithSeconds(hoursToSubtract = 3) {
    const now = new Date();
    now.setHours(now.getHours() - hoursToSubtract);
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  }

  return (
    <>
      <FlexRow style={{ marginTop: "20px" }}>
        <MarketAggText>Market Aggregator</MarketAggText>
        <TimeTypo>Last updated: {getCurrentTimeWithSeconds()}</TimeTypo>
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
                onClick={() => {
                  setActiveTab(item.name);
                  setActiveCountry(item.name);
                }}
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
          <Box sx={{ minWidth: 30, textAlign: "center" }}>
            <FormControl fullWidth>
              <NativeSelect
                value={selectedCategory}
                onChange={handleCategoryChange}
                inputProps={{
                  name: "category",
                  id: "category-native"
                }}
                sx={{
                  borderRadius: "5px",
                  width: "120px",
                  fontFamily: "Inter",
                  paddingLeft: "3px",
                  fontSize: "13px"
                }}
              >
                {categories ? (
                  categories.map((rateCategory: any) => {
                    return (
                      <option
                        key={rateCategory.id}
                        value={rateCategory.name}
                        style={{
                          borderRadius: "3px"
                        }}
                      >
                        {rateCategory.name}
                      </option>
                    );
                  })
                ) : (
                  <option value={1}>Category</option>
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
          {activeTab && (
            <TableContent
              data={rateProvidersFiltered}
              activeCountry={activeCountry}
              category={selectedCategory}
            />
          )}
        </Box>
      </TableWrapper>
    </>
  );
};

interface TableContentProps {
  data: any;
  category: string;
  activeCountry: string;
}

export const commonCellStyle = {
  color: "#0063F5",
  fontSize: "12px",
  fontWeight: "500",
  fontFamily: "Inter",
  gap: "2px"
  // color: "#647082"
};

const TableContent: React.FC<TableContentProps> = ({
  data,
  category,
  activeCountry
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    setIsSubscribed(true);
  };

  const formatTimestamp = (timestamp: any) => {
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString();
  };

  const getCountryCode = (countryName: any) => {
    const countryCodes: { [key: string]: string } = {
      kenya: "KES",
      uganda: "UGX",
      rwanda: "RWF"
    };
    return countryCodes[countryName] || null;
  };

  const filteredData = data?.rateProvidersFiltered?.filter((row: any) => {
    const hasCurrencyCode =
      row.rates[0] && row.rates[0].currency && row.rates[0].currency.code;
    // Filter based on active country code
    return hasCurrencyCode && hasCurrencyCode === getCountryCode(activeCountry);
  });

  return (
    <TableContainer
      component={Paper}
      style={{ position: "relative", backgroundColor: "inherit" }}
    >
      <Table aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={commonCellStyle}>Icon</TableCell>
            <TableCell align="left" scope="row" sx={commonCellStyle}>
              {category}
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
              <Box sx={{ width: "70px" }}>
                Buy($){" "}
                <Image
                  src="/landing/arrows.svg"
                  alt="arrows"
                  height={10}
                  width={12}
                />
              </Box>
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
          {isSubscribed &&
            filteredData?.slice(0, 3).map((row: any, index: any) => (
              <TableRow
                key={index}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Image
                    src={row.icon.toString()}
                    alt="icon"
                    height={30}
                    width={30}
                    style={{ borderRadius: "50%" }}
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
                  {row.rates[0] && row.rates[0].monthlyChange}%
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
          {isSubscribed &&
            filteredData?.slice(3).map((row: any, index: any) => (
              <TableRow
                key={index}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Image
                    src={row.icon.toString()}
                    alt="icon"
                    height={30}
                    width={30}
                    style={{ borderRadius: "50%" }}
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
                  {row.rates[0] && row.rates[0].monthlyChange}%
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
      {!isSubscribed && (
        <Box
          sx={{
            position: "absolute",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(5px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflowX: "unset",
            zIndex: "1"
          }}
        >
          <Box
            onClick={handleSubscribe}
            sx={{
              padding: "10px 20px",
              backgroundColor: "#175CE1",
              color: "#FFFFFF",
              fontWeight: "500",
              borderRadius: "8px",
              fontSize: "12px"
            }}
          >
            Subscribe to see more
          </Box>
        </Box>
      )}
    </TableContainer>
  );
};

export default MarketAggregator;

// width: Fixed (266px)px;
// height: Fixed (40px)px;
// top: 53px;
// left: 32px;
// padding: 16px 173.94px 15px 175.06px;
// gap: 0px;
// border-radius: 8px 0px 0px 0px;
// opacity: 0px;
