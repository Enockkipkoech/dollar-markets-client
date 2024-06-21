import { Box, Skeleton } from "@mui/material";
import React from "react";

const NewsLoader = () => {
  return (
    <>
      <Box>
        <Skeleton height={"8px"} width={"50%"} />
        <Skeleton height={"90px"} width={"100%"} />
      </Box>
      <Box>
        <Skeleton height={"8px"} width={"50%"} />
        <Skeleton height={"90px"} width={"100%"} />
      </Box>
      <Box>
        <Skeleton height={"8px"} width={"50%"} />
        <Skeleton height={"90px"} width={"100%"} />
      </Box>
    </>
  );
};

export default NewsLoader;
