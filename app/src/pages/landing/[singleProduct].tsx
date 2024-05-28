import React from "react";
import DefaultLayout from "@/components/layouts";
import { FlexRow, LandingBtn, TableWrapper } from "@/styles/landing-styles";
import { Box, Typography } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
import { CryptoTable, MarketAggregator } from "@/components/landing-section";
import { useRouter } from "next/router";
import CommonCard from "./commonCard";
import { EXPLORE_NEWS_QUERY } from "@/queries/explore";
import { useQuery } from "@apollo/client";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";

const Product = () => {
  const router = useRouter();
  const currentDate = new Date();

  // Get hours and minutes
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();

  // Format hours to 12-hour format
  const formattedHours = hours > 12 ? hours - 12 : hours;
  const ampm = hours >= 12 ? "pm" : "am";

  // Format minutes to two digits
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

  const {
    data: news,
    loading: newsLoading,
    error: newsError
  } = useQuery(EXPLORE_NEWS_QUERY);
  // Construct the timestamp string
  const timestamp = `Today at ${formattedHours}:${formattedMinutes}${ampm}`;
  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "15px", mt: "4%" }}>
        <CryptoTable />
        <Box sx={{ marginTop: "20px" }}>
          <MarketAggregator />
        </Box>
        {newsLoading ? (
          <SkeletonLoader numberOfSkeletons={3} variant="table" />
        ) : (
          news.news.slice(-1).map((item: any) => (
            <TableWrapper
              sx={{ boxShadow: 0.5, borderRadius: "10px", p: "10px" }}
            >
              <FlexRow style={{ width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px"
                  }}
                >
                  {/* <LandingBtn>Attention</LandingBtn> */}
                  <Typography>{item.title}</Typography>
                </Box>
                {/* <Button>
              <CloseIcon
                sx={{
                  color: "#0063F5",
                  width: "24px",
                  cursor: "pointer",
                  borderRadius: "50%",
                }}
              />
            </Button> */}
              </FlexRow>

              <a href="#">
                <Box
                  sx={{ width: "100%", borderBottom: "0.5px solid #DCD9CE" }}
                ></Box>
                <Box sx={{ textAlign: "center" }}>
                  <img
                    src={item.imageUrl}
                    alt="newsphoto"
                    style={{
                      width: "100%",
                      height: "200px",
                      borderRadius: "5px"
                    }}
                  />
                </Box>
                <br />
                <span className="home-text">{item.description}</span>
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "right"
                  }}
                >
                  <LandingBtn
                    style={{ background: "#0063F5", color: "#ffffff" }}
                    onClick={() => router.push("/explorer")}
                  >
                    View More
                  </LandingBtn>
                </Box>
              </a>
            </TableWrapper>
          ))
        )}
      </Box>
    </DefaultLayout>
  );
};

export default Product;
