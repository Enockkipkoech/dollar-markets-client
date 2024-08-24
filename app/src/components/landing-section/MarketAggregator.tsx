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
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Image, { StaticImageData } from "next/image";
import {
  GET_RATES_BY_CATEGORY,
  GET_RATE_CATEGORIES,
  GET_RATE_PROVIDERS,
  Rates_Cat,
  SUBSCRIPTION_PLAN
} from "@/queries/rates";
import { useQuery } from "@apollo/client";
import ErrorContent from "./errorContent";
import { useRouter } from "next/router";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useTheme } from "@mui/material/styles";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";
import { BlueButton } from "@/styles/Buttons";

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
  icon?: StaticImageData | string;
  rates: Rate[];
  monthly: number;
  country: string;
}

interface MarketAggregatorProps {}

const MarketAggregator: React.FC<MarketAggregatorProps> = () => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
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

  // correct query
  const { data: myRatesProvider, refetch: refetchMyRates } = useQuery(
    Rates_Cat,
    {
      variables: {
        rateCategoryId: activeRateCategoryId,
        country: activeCountry
      },
      skip: activeRateCategoryId === null
    }
  );
  const themData = myRatesProvider?.rateCategories[0];
  console.log("selectedCategory", activeRateCategoryId);
  console.log("myRatesProvider", themData);

  const Data = [
    { id: 1, name: "kenya", title: "Kenya", icon: "/landing/kenya.svg" },
    { id: 2, name: "uganda", title: "Uganda", icon: "/landing/uganda.svg" },
    { id: 3, name: "rwanda", title: "Rwanda", icon: "/landing/rwanda.svg" }
  ];

  useEffect(() => {
    if (rateCategories?.rateCategories) {
      setCategories(rateCategories.rateCategories);

      const defaultCategory = rateCategories.rateCategories.find(
        (category) => category.name === "Bank"
      );
      if (defaultCategory) {
        setActiveRateCategoryId(defaultCategory.id);
      }
    }
  }, [rateCategories]);

  const renderdata = () => {
    let mydata: any = [];
  };
  useEffect(() => {
    if (myRatesProvider && myRatesProvider.rateCategories) {
      // Filter categories to include only "Bank" and "Forex"
      const filteredCategories = myRatesProvider.rateCategories.filter(
        (category: any) => category.name === "Bank" || category.name === "Forex"
      );

      // Set the filtered categories in the state
      setCategories(filteredCategories);

      // Set the default category to "Bank"
      const bankCategory = filteredCategories.find(
        (category: any) => category.name === "Bank"
      );

      if (bankCategory) {
        setActiveRateCategoryId(bankCategory.id);
      }
    }
  }, [myRatesProvider]);

  useEffect(() => {
    if (rateProvidersFiltered && rateProvidersFiltered.rateProviders) {
      const rates = rateProvidersFiltered.rateProviders;
      setRates(rates);
    }
  }, [rateProvidersFiltered]);
  useEffect(() => {
    if (myRatesProvider && myRatesProvider.rateCategories) {
      const rates = myRatesProvider.rateCategories;
      setRates(rates);
    }
  }, [myRatesProvider]);
  useEffect(() => {
    if (activeRateCategoryId !== null) {
      refetchRates();
      refetchMyRates();
      // refetchRateProviders();
    }
  }, [activeRateCategoryId, refetchRates, refetchMyRates]);

  if (loadingCategories || loadingRates) {
    return <SkeletonLoader numberOfSkeletons={4} variant={"table"} />;
  }

  if (errorCategories || errorRates) {
    return <ErrorContent />;
  }

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const newCategory = event.target.value;
    setSelectedCategory(newCategory);

    const selectedCategory: any = categories.filter(
      (category: any) => category.id === newCategory
    );
    if (selectedCategory) {
      setActiveRateCategoryId(activeRateCategoryId);
    }
  };

  function getCurrentTimeWithSeconds(hoursToSubtract = 3) {
    const now = new Date();
    now.setHours(now.getHours() - hoursToSubtract);
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  }

  const CategoryMenu: React.FC<CategoryMenuProps> = ({
    categories,
    selectedCategory,
    handleCategoryChange
  }) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleMenuItemClick = (category: string) => {
      handleCategoryChange({
        target: { value: category }
      } as ChangeEvent<HTMLSelectElement>);
      handleClose();
    };
    return (
      <div>
        <Button
          aria-controls="category-menu"
          aria-haspopup="true"
          onClick={handleClick}
          endIcon={<KeyboardArrowDownIcon />}
          sx={{
            borderRadius: "5px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Inter",
            color: "#6C6C6C",
            fontSize: "10px",
            border: "1px solid gray",
            padding: "2px"
          }}
        >
          {selectedCategory}
        </Button>
        <Menu
          id="category-menu"
          anchorEl={anchorEl}
          keepMounted
          open={Boolean(anchorEl)}
          onClose={handleClose}
        >
          {categories.map((category) => (
            <MenuItem
              sx={{
                fontSize: "12px",
                fontFamily: "Inter",
                fontWeight: "500",
                color: "#6C6C6C",
                minHeight: "20px",
                lineHeight: "24px"
              }}
              key={category.id}
              onClick={() => handleMenuItemClick(category.name)}
            >
              {category.name}
            </MenuItem>
          ))}
        </Menu>
      </div>
    );
  };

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
          <Box sx={{ minWidth: 50, textAlign: "center" }}>
            <CategoryMenu
              categories={categories}
              selectedCategory={selectedCategory}
              handleCategoryChange={handleCategoryChange}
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
  color: "#647082",
  fontSize: "12px",
  fontWeight: "500",
  fontFamily: "Inter",
  gap: "2px"
};

const TableContent: React.FC<TableContentProps> = ({
  data,
  category,
  activeCountry
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const theme = useTheme();
  const router = useRouter();

  const formatTimestamp = (timestamp: any) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  const {
    loading: currentUserLoading,
    refetch: refetchCurrentUser,
    data: currentUserData
  } = useQuery(GET_CURRENT_USER_QUERY, {
    variables: {}
  });

  function findActivePlan() {
    let data = currentUserData?.currentUser?.Subscription;
    const activePlan = data?.find((plan) => plan.isActive === true);
    return activePlan || null;
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setIsSubscribed(findActivePlan()?.isActive === true);
    }, 1000);
    return () => clearInterval(interval);
  }, [currentUserData?.currentUser?.Subscription, findActivePlan()]);

  // console.log("categories",  activeCountry,data  )
  const getCountryCode = (countryName: any) => {
    const countryCodes: { [key: string]: string } = {
      kenya: "KES",
      uganda: "UGX",
      rwanda: "RWF"
    };
    return countryCodes[countryName] || null;
  };

  const filteredData = data?.rateProviders?.filter((row: any) => {
    const hasCurrencyCode =
      row.rates[0] && row.rates[0].fiat && row.rates[0].fiat.symbol;
    return !isSubscribed
      ? hasCurrencyCode &&
          hasCurrencyCode === getCountryCode(activeCountry) &&
          (row.name === "CBK" ||
            row.name === "Bank of Uganda" ||
            row.name === "National Bank of Rwanda")
      : hasCurrencyCode && hasCurrencyCode === getCountryCode(activeCountry);
  });
  const handleSubscribe = () => {
    router.push("/subscription");
  };
  const limitedData = filteredData?.slice(0, 1);
  console.log("data", data);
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
                <Box sx={{ width: "70px", color: "#647082" }}>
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
                    {/* make the grapghs to be shown when the monthly change is positive
                     and shown different when the monthly change is negative */}
                    {row.rates[0] && row.rates[0].monthlyChange > 0 ? (
                      <Image
                        src="/traders/graphs.svg"
                        alt="icon"
                        style={{ color: "#647082" }}
                        height={30}
                        width={70}
                      />
                    ) : (
                      <Image
                        src="/traders/loss.svg"
                        alt="icon"
                        style={{ color: "#647082" }}
                        height={30}
                        width={70}
                      />
                    )}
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
              "background: linear-gradient(179.59deg, rgba(9, 9, 12, 0.8) 0.35%, #0A0707 99.65%)",
            borderRadius: "0px 0px 8px 8px",
          }}
        >
          <BlueButton
            variant="contained"
            color="primary"
            onClick={handleSubscribe}
            sx={{
              width: "95%",
              padding: "7px 20px",
              backgroundColor: theme.palette.secondary.main,
              color: theme.palette.inputBackground.default,
              mt: "30px",
              fontSize: "15px",
              fontWeight: "500",
              textDecoration: "none"
            }}
          >
            Subscribe to see more
          </BlueButton>
        </Box>
      )}
    </>
  );
};

interface CategoryMenuProps {
  categories: RateCategory[];
  selectedCategory: string;
  handleCategoryChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

export default MarketAggregator;
