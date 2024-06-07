import React, { ChangeEvent, use, useEffect, useState } from "react";
import {
  CountryBtn,
  FlexRow,
  MarketAggText,
  TableWrapper,
  TimeTypo,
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
  GET_RATE_PROVIDERS,
  SUBSCRIPTION_PLAN,
} from "@/queries/rates";
import { useQuery } from "@apollo/client";
import Skeletone from "./skeletone";
import ErrorContent from "./errorContent";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthProvider";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";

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
    error: errorCategories,
  } = useQuery(GET_RATE_CATEGORIES);

  const {
    data: rateProvidersFiltered,
    refetch: refetchRates,
    loading: loadingRates,
    error: errorRates,
  } = useQuery(GET_RATES_BY_CATEGORY, {
    variables: { rateCategoryId: activeRateCategoryId, country: activeCountry },
    skip: activeRateCategoryId === null,
  });

  const { data: rateProviders, refetch: refetchRateProviders } = useQuery(
    GET_RATE_PROVIDERS,
    {
      variables: { rateCategoryId: activeRateCategoryId },
      skip: activeRateCategoryId === null,
    }
  );

  const Data = [
    { id: 1, name: "kenya", title: "Kenya", icon: "/landing/kenya.svg" },
    { id: 2, name: "uganda", title: "Uganda", icon: "/landing/uganda.svg" },
    { id: 3, name: "rwanda", title: "Rwanda", icon: "/landing/rwanda.svg" },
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
              gap: "5px",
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
                  id: "category-native",
                }}
                sx={{
                  borderRadius: "5px",
                  width: "120px",
                  fontFamily: "Inter",
                  paddingLeft: "3px",
                  fontSize: "13px",
                }}
              >
                {categories ? (
                  categories.map((rateCategory: any) => {
                    return (
                      <option
                        key={rateCategory.id}
                        value={rateCategory.name}
                        style={{
                          borderRadius: "3px",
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
              display: "none",
            },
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
  gap: "2px",
};

const TableContent: React.FC<TableContentProps> = ({
  data,
  category,
  activeCountry,
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const router = useRouter();

  const {
    data: subsPlan,
    error: error,
    refetch: refetchingPlan,
  } = useQuery(SUBSCRIPTION_PLAN);
  const formatTimestamp = (timestamp: any) => {
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString();
  };

  const {
    loading: currentUserLoading,
    refetch: refetchCurrentUser,
    data: currentUserData,
  } = useQuery(GET_CURRENT_USER_QUERY, {
    variables: {},
  });
  const user = useAuth();
  // console.log("user3", currentUserData.currentUser.Subscription);

  function findActivePlan() {
    let data = currentUserData?.currentUser.Subscription;
    // Use find to locate the first element where isActive is true
    const activePlan = data?.find((plan) => plan.isActive === false);

    // Check if an active plan was found, otherwise return null
    return activePlan || null;
  }

  console.log("findActivePlan", findActivePlan());

  //refecthing the subscription plan, afeter every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
<<<<<<< HEAD
      setIsSubscribed(findActivePlan()?.isActive === false);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentUserData?.currentUser.Subscription, findActivePlan()]);
=======
      setIsSubscribed(
        findActivePlan().isActive === false
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [ currentUserData?.currentUser.Subscription, findActivePlan()]);
>>>>>>> 4ecb22d0557acc1e0a1a6f85e20877a474d96e67

  const getCountryCode = (countryName: any) => {
    const countryCodes: { [key: string]: string } = {
      kenya: "KES",
      uganda: "UGX",
      rwanda: "RWF",
    };
    return countryCodes[countryName] || null;
  };
  const filteredData = data?.rateProvidersFiltered?.filter((row: any) => {
    const hasCurrencyCode =
      row.rates[0] && row.rates[0].fiat && row.rates[0].fiat.symbol;
    // Filter based on active country code
    return !isSubscribed
      ? hasCurrencyCode &&
          hasCurrencyCode === getCountryCode(activeCountry) &&
          (row.name === "CBK" ||
            row.name === "Bank of Uganda" ||
            row.name === "National Bank of Rwanda")
      : hasCurrencyCode && hasCurrencyCode === getCountryCode(activeCountry);
  });

  const handleSubscribe = () => {
    // setIsSubscribed(true);
    router.push("/subscription");
  };
  const limitedData = filteredData?.slice(0, 1);

  return (
    <>
      <TableContainer component={Paper}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell sx={commonCellStyle}>Icon</TableCell>
              <TableCell align="left" scope="row" sx={commonCellStyle}>
                <Box sx={{ width: "80px" }}>
                  {category}
                  <Image
                    src="/landing/arrows.svg"
                    alt="arrows"
                    height={10}
                    width={12}
                  />
                </Box>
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
                <Box sx={{ width: "70px" }}>
                  Chart{" "}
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
                  Date{" "}
                  <Image
                    src="/landing/arrows.svg"
                    alt="arrows"
                    height={10}
                    width={12}
                  />
                </Box>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(isSubscribed ? filteredData : limitedData)?.map(
              (row: any, index: any) => (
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
                        width: "100px",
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
                      width: "100px",
                    }}
                  >
                    {row.rates[0] && row.rates[0].sell}
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      ...commonCellStyle,
                      color: "#647082",
                      width: "100px",
                    }}
                  >
                    {row.rates[0] && row.rates[0].buy}
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{
                      ...commonCellStyle,
                      color: "#647082",
                      width: "100px",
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
                      width: "100px",
                    }}
                  >
                    {row.rates[0] && formatTimestamp(row.rates[0].updatedAt)}
                  </TableCell>
                </TableRow>
              )
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {!isSubscribed && (
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            height: "120px",
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0) 10.07%, rgba(0, 31, 77, 0.35) 69.12%, #001F4D 99.37%)",
            borderRadius: "0px 0px 8px 8px",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubscribe}
            sx={{
              padding: "10px 20px",
              backgroundColor: "#0063F5",
              color: "#fff",
              mt: "30px",
              fontSize: "12px",
              fontWeight: "500",
              textDecoration: "uppercase",
            }}
          >
            Subscribe to see more
          </Button>
        </Box>
      )}
    </>
  );
};

export default MarketAggregator;
