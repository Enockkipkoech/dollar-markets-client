import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";

const Configure = () => {
  return (
    <DefaultLayout>
      {" "}
      <Box sx={{ background: "#F8F9FA", p: "2%" }}>
        <Box
          sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}
        ></Box>
      </Box>
    </DefaultLayout>
  );
};

export default Configure;
