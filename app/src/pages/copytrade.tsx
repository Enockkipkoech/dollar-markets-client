import React from "react";
import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import withAuth from "@/wraps/withAuth";

const index = () => {
  const router = useRouter();

  return (
    <DefaultLayout>
      <Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            height: "100vh"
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
            <span
              style={{
                color: "#D6FC3E",
              }}
            >
              Copy
            </span>{" "}
            the pros,
            <br /> Grow your
            <span
              style={{
                color: "#D6FC3E",
              }}
            >
              &nbsp; Dollars
            </span>{" "}
          </Typography>
          <Typography sx={{ fontFamily: "DM Sans" }}>
            Copying enables users to track highly successful traders and emulate
            their trades with the goal of making profits from similar
            transactions
          </Typography>
          <Box
            sx={{
              background: "#212126",
              borderRadius: "10px",
              padding: "3rem 20px",
              display: "flex",
              alignItems: "center",
              marginTop: "1.5rem",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1.2rem",
                fontWeight: "500",
                maxWidth: "190px",
              }}
            >
             Copy winning trades and multiply your profits effortlessly
            </Typography>
            <Box>
              <Image src="/trade.svg" height={80} width={80} alt="" />
            </Box>
          </Box>
          <BlueButton
            sx={{ fontFamily: "DM Sans" }}
            onClick={() => router.push("/copytrading/proTraders")}
          >
            Start Now
          </BlueButton>
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default withAuth(index);
