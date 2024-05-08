import DefaultLayout from '@/components/layouts'
import { WhiteButton } from '@/styles/Buttons'
import { CardWhiteTypo, BigWhiteTypo } from '@/styles/Typos'
import { Box, Typography, Button, Grid, Avatar } from '@mui/material'
import React from 'react'

function All() {
  return (
    <>
    <DefaultLayout>
      <Box sx={{ width: "90%", margin: "auto", mt: 4 }}>
        <Box sx={{ width: "100%" }}>
          <br />
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
            >
              Engage
              <br />
              <span style={{ fontSize: "10px" }}>Latest</span>
            </Typography>
            <Typography
              sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
            >
              Engage
            </Typography>
          </Box>
          <Box
            sx={{
              width: "100%",
            }}
          >
            {/* map the grid 5 times  */}
            <Grid container>
              <Grid item xs={2} sx={{ p: 2 }}>
                <Avatar src={"laptop.svg"} />
              </Grid>
              <Grid item xs={7} sx={{ p: 2 }}>
                <Typography sx={{ color: "#415156", fontSize: "14px", fontWeight:"600" }}>
                  {" "}
                  Software Development{" "}
                </Typography>
                <Typography sx={{ color: "#707070", fontSize: "12px", fontWeight:"400" }}>
                  {" "}
                  Expert Guide
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Typography sx={{ color: "#0063F5", fontSize: "10px", fontWeight:"400" }}> Read &gt; </Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={2} sx={{ p: 2 }}>
                <Avatar src={"laptop.svg"} />
              </Grid>
              <Grid item xs={7} sx={{ p: 2 }}>
                <Typography sx={{ color: "#415156", fontSize: "14px", fontWeight:"600" }}>
                  {" "}
                  Web3 Design
                </Typography>
                <Typography sx={{ color: "#707070", fontSize: "12px", fontWeight:"400" }}>
                  {" "}
                  Expert Guide
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Typography sx={{ color: "#0063F5", fontSize: "10px", fontWeight:"400" }}> Read &gt; </Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={2} sx={{ p: 2 }}>
                <Avatar src={"laptop.svg"} />
              </Grid>
              <Grid item xs={7} sx={{ p: 2 }}>
                <Typography sx={{ color: "#415156", fontSize: "14px", fontWeight:"600" }}>
                  {" "}
                  Play 2 earm {" "}
                </Typography>
                <Typography sx={{ color: "#707070", fontSize: "12px", fontWeight:"400" }}>
                  {" "}
                  Expert Guide
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Typography sx={{ color: "#0063F5", fontSize: "10px", fontWeight:"400" }}> Read &gt; </Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={2} sx={{ p: 2 }}>
                <Avatar src={"laptop.svg"} />
              </Grid>
              <Grid item xs={7} sx={{ p: 2 }}>
                <Typography sx={{ color: "#415156", fontSize: "14px", fontWeight:"600" }}>
                  {" "}
                  Software Development{" "}
                </Typography>
                <Typography sx={{ color: "#707070", fontSize: "12px", fontWeight:"400" }}>
                  {" "}
                  Software Development{" "}
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Typography sx={{ color: "#0063F5", fontSize: "10px", fontWeight:"400" }}> Read &gt; </Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={2} sx={{ p: 2 }}>
                <Avatar src={"laptop.svg"} />
              </Grid>
              <Grid item xs={7} sx={{ p: 2 }}>
                <Typography sx={{ color: "#415156", fontSize: "14px", fontWeight:"600" }}>
                  {" "}
                  web Development
                </Typography>
                <Typography sx={{ color: "#707070", fontSize: "12px", fontWeight:"400" }}>
                  {" "}
                  Expert Guide
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Typography sx={{ color: "#0063F5", fontSize: "10px", fontWeight:"400" }}> Read &gt; </Typography>
              </Grid>
            </Grid>
            <Grid container>
              <Grid item xs={2} sx={{ p: 2 }}>
                <Avatar src={"laptop.svg"} />
              </Grid>
              <Grid item xs={7} sx={{ p: 2 }}>
                <Typography sx={{ color: "#415156", fontSize: "14px", fontWeight:"600" }}>
                  {" "}
                 Online writing
                </Typography>
                <Typography sx={{ color: "#707070", fontSize: "12px", fontWeight:"400" }}>
                  {" "}
                  Expert Guide
                </Typography>
              </Grid>
              <Grid item xs={3} sx={{ p: 2 }}>
                <Typography sx={{ color: "#0063F5", fontSize: "10px", fontWeight:"400" }}> Read &gt; </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </DefaultLayout>
  </>
  )
}

export default All