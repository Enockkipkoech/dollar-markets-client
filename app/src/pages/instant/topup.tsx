import { BlackTypo, GreyTypo } from '@/styles/Typos'
import { Box, Grid } from '@mui/material'
import React from 'react'
import Image from 'next/image'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

function topup() {
    const data = [
        {
          amount: "KES. 28,000",
          duration: "1-2 Hrs",
          exchange: "Binance P2P",
          rate: "Ksh 140.00= $1.00"
        },
        {
          amount: "KES. 28,000",
          duration: "1 Day",
          exchange: "Card",
          rate: "Ksh 140.00= $1.00"
        },
        {
          amount: "KES. 28,000",
          duration: "1 Day",
          exchange: "Card",
          rate: "Ksh 140.00= $1.00"
        }
      ];
  return (
   <>
           <Box
          sx={{
            p: "18px 10px  18px  10px",
            background: "#fff",
            mt: "7%",
            display: "flex",
            borderRadius: "12px",
            boxShadow: "rgba(0, 0, 0, 0.075)",
            justifyContent: "space-between"
          }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Box>
              <Image src="/mpesa.png" width={53} height={21} alt="" />
            </Box>
            <BlackTypo>Deposit from M-Pesa</BlackTypo>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            {" "}
            <GreyTypo>Recommended</GreyTypo>
            <KeyboardArrowRightIcon
              sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
            />
          </Box>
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
                  {/* buttons */}
                  <Box>iP2P</Box>
                  <AccessTimeIcon fontSize="small" sx={{ color: "#116DF5" }} />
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
        {data.map((item:any, index:any) => (
          <Grid container spacing={1} sx={{ marginTop: "10px" }} key={index}>
            <Grid item xs={3}>
              <Box
                sx={{
                  backgroundColor: "#EDF1F7",
                  borderRadius: index === 0 ? "5px 0 0 5px" : "0",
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
                {item.amount}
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
                    {item.duration}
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
                    {item.exchange}
                  </Box>
                </Box>

                <Box
                  sx={{
                    fontWeight: "400",
                    fontSize: "12px"
                  }}
                >
                  {item.rate}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={3}>
              <Box
                sx={{
                  backgroundColor: "#EDF1F7",
                  borderRadius: index === 0 ? "0 5px 5px 0" : "0",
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
        ))}
   </>
  )
}

export default topup