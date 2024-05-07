import DefaultLayout from "@/components/layouts";
import { Box, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/router";

function Earn() {
  const router = useRouter();
  return (
    <>
      <DefaultLayout>
        <Box sx={{ width: "90%", margin: "auto" }}>
          <Typography
            sx={{
              color: "#0063F5",
              fontSize: "14px",
              fontWeight: "500",
              mt: 5,
            }}
          >
            Select an option
          </Typography>
          <Box
            onClick={() => {
              router.push("/mmc");
            }}
            sx={{
              width: "100%",
              mt: 3,
              p: 3,
              borderRadius: "7px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              boxShadow:"rgba(149, 157, 165, 0.2) 0px 8px 24px",
              "&:hover": { background: "#0063F5", "*": { 
                color: "#fff" 
            }},
            }}
          >
            <img src="Coins.svg" />
            <Typography sx={{ mt: 3, color: "#0063F5", fontSize: "14px" }}>
              Make Money
            </Typography>
          </Box>
          <Box
            sx={{
              width: "100%",
              mt: 3,
              p: 3,
              borderRadius: "7px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              boxShadow:"rgba(149, 157, 165, 0.2) 0px 8px 24px",
              "&:hover": { background: "#0063F5", "*": { 
                color: "#fff" 
            }},
            }}
            onClick={() => {
              router.push("/gmc");
            }}
          >
            <img src="thumbs.svg" />
            <Typography sx={{ mt: 3, color: "#0063F5", fontSize: "14px" }}>
              Grow Money
            </Typography>
          </Box>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default Earn;
