import React from "react";
import DefaultLayout from "../layouts";
import { Box, Grid } from "@mui/material";
import { BigWhiteTypo, CardWhiteTypo } from "@/styles/Typos";
import { WhiteButton } from "@/styles/Buttons";
import Image, { StaticImageData } from "next/image";
import Deposit from "../../../public/explorer/deposit.svg";
import Withdraw from "../../../public/explorer/widthraw.svg";
import Transfer from "../../../public/explorer/transfer.svg";
import History from "../../../public/explorer/history.svg";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
}
const Explore = () => {
  const Menu: ExploreProps[] = [
    {
      title: "deposit",
      icon: Deposit
    },
    {
      title: "withdraw",
      icon: Withdraw
    },
    {
      title: "transfer",
      icon: Transfer
    },
    {
      title: "history",
      icon: History
    }
  ];
  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "2%", minHeight: "100vh" }}>
        <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
          <CardWhiteTypo>Welcome Felix,</CardWhiteTypo>
          <BigWhiteTypo sx={{ mt: "4%" }}>
            Start Earning With Dollar Markets
          </BigWhiteTypo>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "4%" }}
          >
            <WhiteButton sx={{ height: "30px", alignSelf: "self-end" }}>
              Start Now
            </WhiteButton>
            <Image src="/dollar.png" width={74} height={41} alt="" />
          </Box>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "4%" }}
          ></Box>
        </Box>
        <Grid container spacing={1} sx={{ marginTop: "10px" }}>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#0063F5",
                borderRadius: "5px 0 0 5px",
                color: "#fff",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto"
              }}
            >
              KES. 28,000
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                backgroundColor: "#0063F5",
                color: "#fff",
                height: "56px",
                alignItems: "start",
                display: "flex",
                flexDirection: "column",
                fontSize: "12px",
                justifyContent: "center",
                gap: "5px",
                paddingLeft: "10px",
                fontFamily: "Roboto"
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "35px"
                }}
              >
                <Box
                  sx={{
                    fontSize: "15px",
                    fontWeight: "700"
                  }}
                >
                  Instant
                </Box>
                <Box
                  sx={{
                    backgroundColor: "#F4F3F8",
                    color: "#116DF5",
                    height: "20px",
                    alignItems: "center",
                    display: "flex",
                    fontSize: "12px",
                    padding: "6px",
                    justifyContent: "center",
                    fontWeight: "400",
                    fontFamily: "Roboto",
                    borderRadius: "5px",
                    gap: "5px"
                  }}
                >
                  <Box>iP2P</Box>
                  <Box>
                    <span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 4.33333V7L9 9M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z"
                          stroke="#116DF5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </span>
                  </Box>
                </Box>
              </Box>

              <Box
                sx={{
                  fontWeight: "400",
                  fontSize: "12px"
                }}
              >
                Ksh 140.00= $1.00
              </Box>
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#0063F5",
                borderRadius: "0 5px 5px 0",
                color: "#fff",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto"
              }}
            >
              $ 200.00
            </Box>
          </Grid>
        </Grid>
        <Grid container spacing={1} sx={{ marginTop: "10px" }}>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                borderRadius: "5px 0 0 5px",
                color: "#6C757D",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              KES. 28,000
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                color: "#6C757D",
                height: "56px",
                alignItems: "start",
                display: "flex",
                flexDirection: "column",
                fontSize: "12px",
                justifyContent: "center",
                gap: "5px",
                paddingLeft: "10px",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "35px"
                }}
              >
                <Box
                  sx={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "#116DF5"
                  }}
                >
                  1-2 Hrs
                </Box>
                <Box
                  sx={{
                    color: "#6C757D",
                    fontSize: "12px",
                    justifyContent: "center",
                    fontWeight: "400",
                    fontFamily: "Roboto"
                  }}
                >
                  Binance P2P
                </Box>
              </Box>

              <Box
                sx={{
                  fontWeight: "400",
                  fontSize: "12px"
                }}
              >
                Ksh 140.00= $1.00
              </Box>
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                borderRadius: "0 5px 5px 0",
                color: "#6C757D",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              $ 200.00
            </Box>
          </Grid>
        </Grid>
        <Grid container spacing={1} sx={{ marginTop: "10px" }}>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                borderRadius: "5px 0 0 5px",
                color: "#6C757D",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              KES. 28,000
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                color: "#6C757D",
                height: "56px",
                alignItems: "start",
                display: "flex",
                flexDirection: "column",
                fontSize: "12px",
                justifyContent: "center",
                gap: "5px",
                paddingLeft: "10px",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "35px"
                }}
              >
                <Box
                  sx={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "#116DF5"
                  }}
                >
                  1-2 Hrs
                </Box>
                <Box
                  sx={{
                    color: "#6C757D",
                    fontSize: "12px",
                    justifyContent: "center",
                    fontWeight: "400",
                    fontFamily: "Roboto"
                  }}
                >
                  Binance P2P
                </Box>
              </Box>

              <Box
                sx={{
                  fontWeight: "400",
                  fontSize: "12px"
                }}
              >
                Ksh 140.00= $1.00
              </Box>
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                borderRadius: "0 5px 5px 0",
                color: "#6C757D",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              $ 200.00
            </Box>
          </Grid>
        </Grid>{" "}
        <Grid container spacing={1} sx={{ marginTop: "10px" }}>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                borderRadius: "5px 0 0 5px",
                color: "#6C757D",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              KES. 28,000
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                color: "#6C757D",
                height: "56px",
                alignItems: "start",
                display: "flex",
                flexDirection: "column",
                fontSize: "12px",
                justifyContent: "center",
                gap: "5px",
                paddingLeft: "10px",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "35px"
                }}
              >
                <Box
                  sx={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "#116DF5"
                  }}
                >
                  1-2 Hrs
                </Box>
                <Box
                  sx={{
                    color: "#6C757D",
                    fontSize: "12px",
                    justifyContent: "center",
                    fontWeight: "400",
                    fontFamily: "Roboto"
                  }}
                >
                  Card
                </Box>
              </Box>

              <Box
                sx={{
                  fontWeight: "400",
                  fontSize: "12px"
                }}
              >
                Ksh 140.00= $1.00
              </Box>
            </Box>
          </Grid>
          <Grid item xs={3}>
            <Box
              sx={{
                backgroundColor: "#EDF1F7",
                borderRadius: "0 5px 5px 0",
                color: "#6C757D",
                height: "56px",
                alignItems: "center",
                display: "flex",
                fontSize: "12px",
                justifyContent: "center",
                fontWeight: "400",
                fontFamily: "Roboto",
                border: "1px solid #116DF5"
              }}
            >
              $ 200.00
            </Box>
          </Grid>
        </Grid>
        <Grid container sx={{ marginTop: "10px" }}>
          {Menu.map((item, index) => (
            <Grid item xs={3} key={index}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#FFFFFF",
                  height: "72px",
                  borderRadius: "5px",
                  boxShadow: "#ffff",
                  width: "95%",
                  margin: "auto",
                  gap: "5px"
                }}
              >
                <Image src={item.icon} width={32} height={32} alt="" />
                <Box
                  sx={{
                    color: "#6C757D",
                    fontFamily: "Roboto",
                    fontWeight: "400",
                    fontSize: "12px"
                  }}
                >
                  {item.title}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        {/* grapgh */}
        <Box
          sx={{
            background: "#EDF1F7",
            borderRadius: "12px",
            p: "5%",
            marginTop: "10px"
          }}
        >
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "4%" }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "center",
                justifyContent: "flex-start"
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  justifyContent: "center",
                  fontWeight: "400",
                  fontFamily: "Roboto",
                  color: "#777777"
                }}
              >
                <Box></Box>
                <Box>img</Box>
              </Box>
              <Box></Box>
              <Box></Box>
              <Box></Box>
            </Box>
            <Image src="/explorer/graph.svg" width={74} height={41} alt="" />
          </Box>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "4%" }}
          ></Box>
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Explore;
