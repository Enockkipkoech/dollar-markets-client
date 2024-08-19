import React from "react";
import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import withAuth from "@/wraps/withAuth";

const instant = () => {
  const router = useRouter();

  return (
    <DefaultLayout>
      <Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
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
              Buy
            </span>{" "}
            and{" "}
            <span
              style={{
                color: "#D6FC3E",
              }}
            >
              Sell
            </span>{" "}
            Crypto Instantly on iP2P{" "}
          </Typography>
          <Typography sx={{ fontFamily: "DM Sans" }}>
            IP2P enables instant, secure crypocurrency trading with others in
            real-time, using Mpesa, cards or bank transfers
          </Typography>
          <Box
            sx={{
              background: "#212126",
              borderRadius: "10px",
              padding: "30px 20px",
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
              }}
            >
              Seamless <br /> Peer to Peer Experience
            </Typography>
            <Box>
              <Image src="/ip2p.svg" height={100} width={180} alt="" />
            </Box>
          </Box>
          <BlueButton
            sx={{ fontFamily: "DM Sans" }}
            onClick={() => router.push("/instant-pay/ip2p")}
          >
            Start Now
          </BlueButton>
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default withAuth(instant);
