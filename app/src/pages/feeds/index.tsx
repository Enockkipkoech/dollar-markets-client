import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box, styled, Typography } from "@mui/material";
import Image from "next/image";
import FeedCardComponent from "./feedCardComponent";
import withAuth from "@/wraps/withAuth";

const DollarFeeds = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  width: "100%",
  margin: "2rem 0",
}));

const index = () => {
  return (
    <DefaultLayout>
      <DollarFeeds>
        <Box>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontWeight: 700,
              fontSize: "32px",
            }}
          >
            <span style={{ color: "#D6FC3E" }}>Trending</span> Insights
          </Typography>
        </Box>
        <FeedCardComponent />
        <Box
          sx={{
            background: "inherit",
            gap: "40px",
            justifyContent: "flex-start",
            display: "flex",
            padding: "1rem 10px",
            width: "100%",
            alignItems: "center",
          }}
        >
          <Image src="/cube2.svg" alt="" width={135} height={176} />
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                fontWeight: 700,
                fontFamily: "DM Sans",
                fontSize: "18px",
              }}
            >
              Stay Upto Date
              <br />
              with the Latest
              <br />
              Market feeds
            </Box>
          </Box>
        </Box>
      </DollarFeeds>
    </DefaultLayout>
  );
};

export default withAuth(index);
