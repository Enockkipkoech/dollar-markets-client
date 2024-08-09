import React from "react";
import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

const swap = () => {
  return (
    <DefaultLayout>
      <Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontSize: "2rem",
              fontWeight: "600",
              marginTop: "2rem",
            }}
          >
            {" "}
            Swap
            <span
              style={{
                color: "#D6FC3E",
              }}
            >
              &nbsp; Dollars,
            </span>{" "}
            and <br /> Digital Assets
          </Typography>
          <Typography sx={{ fontFamily: "DM Sans" }}>
            Instantly swap assets peer-to-peer with real-time, secure and
            efficient transactions. Experience seamless, decentralized trading
            today
          </Typography>
          <Box
            sx={{
              background: "#212126",
              borderRadius: "15px",
              padding: "10px",
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              marginTop: "1.5rem",
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1.2rem",
                fontWeight: "600",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              Dollars, Assets
              <Image
                src="/coing.svg"
                height={50}
                width={100}
                alt=""
                style={{
                  alignItems: "flex-start",
                }}
              />
            </Typography>
            <Box>
              <Image src="/Swap.svg" height={200} width={150} alt="" />
            </Box>
          </Box>
          <BlueButton sx={{ fontFamily: "DM Sans" }}>Start Swapping</BlueButton>
        </Box>
        
      </Box>
    </DefaultLayout>
  );
};

export default swap;
