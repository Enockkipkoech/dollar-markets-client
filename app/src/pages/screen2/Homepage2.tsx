import { CardImg } from "@/styles/guides/guides-styles";
import { ProConatiner } from "@/styles/news-styles";
import { Box, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import React from "react";

const Competitions = [
  {
    symbol: "/DMx.svg",
    name: "DMx Trading",
    days: "12",
    amount: "1,000",
    reward: "Prize",
  },
  {
    symbol: "/HedgeX.svg",
    name: "HedgeX LLC",
    days: "12",
    amount: "3,500",
    reward: "Prize",
  },
  {
    symbol: "/Klin.svg",
    name: "Klin",
    days: "12",
    amount: "5,000",
    reward: "Prize",
  },
];

const Homepage2 = () => {
  const theme = useTheme();

  return (
    <div>
      <ProConatiner>
        <CardImg>
          <Image src="/Chart.png" alt="blogs img" width={337} height={150} />
        </CardImg>
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            borderRadius: "8px",
            paddingTop: "20px 10px",
            width: "100%",
          }}
        >
          <Box
            sx={{
              background: "#18181C",
              borderTopLeftRadius: "10px",
              marginTop: "-20px",
              borderTopRightRadius: "10px",
              padding: "20px 10px 30px 10px",
            }}
          >
            <Box
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "3px",
                marginBottom: "10px",
              }}
            >
              <span className="upgrade">Delano Trading Challenge</span>
              <span className="subs">Up to 3,000 USD up for grabs!</span>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "10px",
              }}
            >
              <span className="partner">
                Partnership with Delano LLC 3 days left
              </span>
              <span className="event">Featured</span>
            </Box>
            <Image
              src="/ar.svg"
              height={32}
              width={32}
              alt="proImage"
              className="arrow"
            />
          </Box>
        </Box>
      </ProConatiner>

      <Box
        sx={{
          marginTop: "40px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "100%",
        }}
      >
        <Typography
          style={{
            fontFamily: "DM Sans",
            fontWeight: 400,
            fontSize: "1rem",
          }}
        >
          Ongoing Competitions
        </Typography>
        <Box
          style={{
            display: "flex",
            gap: "1rem",
            flexDirection: "column",
            background: "#18181C",
            borderRadius: "8px",
            padding: "12px",
          }}
        >
          {Competitions.map((item, index) => {
            return (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  background: theme.palette.cardBg.main,
                  padding: "13px",
                  borderRadius: "10px",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <Image
                      src={item.symbol}
                      width={40}
                      height={41}
                      alt="Graph"
                      style={{ borderRadius: "5px" }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: "DM Sans",
                          fontSize: "16px",
                          color: "#FFFFFF",
                          fontWeight: "400",
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "DM Sans",
                          fontSize: "12px",
                          color: "#575B66",
                          fontWeight: "400",
                        }}
                      >
                        {item.days}&nbsp;days left
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    alignItems: "right",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "16px",
                      color: "#ffff",
                      fontWeight: "400",
                      textAlign: "right",
                    }}
                  >
                    {item.amount}&nbsp;USD
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "12px",
                      color: "#575B66",
                      fontWeight: "400",
                      textAlign: "right",
                    }}
                  >
                    {item.reward}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </div>
  );
};

export default Homepage2;
