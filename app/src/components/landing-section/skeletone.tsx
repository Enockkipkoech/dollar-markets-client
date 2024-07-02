import {
  FlexRow,
  MarketAggText,
  TimeTypo,
  TableWrapper
} from "@/styles/landing-styles";
import { Box, Skeleton } from "@mui/material";
import React from "react";

const Skeletone = () => {
  return (
    <div>
      <FlexRow style={{ marginTop: "20px" }}>
        <MarketAggText>Market Aggregator</MarketAggText>
        <TimeTypo>Last updated: --:--:--</TimeTypo>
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
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
          </Box>
          <Box sx={{ width: "30%", height: 30, backgroundColor: "#647082" }}>
            <Skeleton />
          </Box>
        </FlexRow>
        <FlexRow style={{ width: "100%" }}>
          <Box
            sx={{
              width: "220px",
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}
          >
            {/* Skeleton for Country Tabs */}
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
          </Box>
          <Box sx={{ width: "30%", height: 30, backgroundColor: "#647082" }}>
            <Skeleton />
          </Box>
        </FlexRow>
        <FlexRow style={{ width: "100%" }}>
          <Box
            sx={{
              width: "220px",
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}
          >
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
          </Box>
          <Box sx={{ width: "30%", height: 30, backgroundColor: "#647082" }}>
            <Skeleton />
          </Box>
        </FlexRow>
        <FlexRow style={{ width: "100%" }}>
          <Box
            sx={{
              width: "220px",
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}
          >
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
            <Box sx={{ width: "100%", height: 30, backgroundColor: "#647082" }}>
              <Skeleton />
            </Box>
          </Box>
          <Box sx={{ width: "30%", height: 30, backgroundColor: "#647082" }}>
            <Skeleton />
          </Box>
        </FlexRow>
      </TableWrapper>
    </div>
  );
};

export default Skeletone;
