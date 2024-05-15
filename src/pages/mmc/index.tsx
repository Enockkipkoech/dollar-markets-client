import DefaultLayout from "@/components/layouts";
import { WhiteButton } from "@/styles/Buttons";
import { CardWhiteTypo, BigWhiteTypo } from "@/styles/Typos";
import { Avatar, Box, Button, Grid, Link, Typography } from "@mui/material";
import React from "react";
import Image from "next/image";

function MMC() {
  return (
    <>
      <DefaultLayout>
        <Box sx={{ width: "90%", margin: "auto", mt: 4 }}>
          <Box
            sx={{
              background: "#0063F5",
              borderRadius: "12px",
              p: "5%"
            }}
          >
            <CardWhiteTypo>Get Started</CardWhiteTypo>
            <BigWhiteTypo sx={{ mt: "4%" }}>Join.Earn.Grow</BigWhiteTypo>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: "4%"
              }}
            >
              <WhiteButton sx={{ height: "30px", alignSelf: "self-end" }}>
                Start Now
              </WhiteButton>
              <Image src="/thumbs.svg" width={74} height={41} alt="" />
            </Box>
          </Box>
          <Box sx={{ width: "100%", m: "auto", mt: 4 }}>
            <Box sx={{ width: "100%", display: "flex", alignItems: "center" }}>
              <Image
                src={"tick.svg"}
                width={74}
                height={11}
                alt=""
                style={{ width: "10px", height: "10px", marginRight: "10px" }}
              />
              <Typography
                sx={{ color: "#415156", fontSize: "12px", fontWeight: "500" }}
              >
                Many ways to earn money.
              </Typography>
            </Box>
            <Box sx={{ width: "100%", display: "flex", alignItems: "center" }}>
              <Image
                src={"tick.svg"}
                width={74}
                height={11}
                alt=""
                style={{ width: "10px", height: "10px", marginRight: "10px" }}
              />
              <Typography
                sx={{ color: "#415156", fontSize: "12px", fontWeight: "500" }}
              >
                Many ways to be paid.
              </Typography>
            </Box>
            <Box sx={{ width: "100%", display: "flex", alignItems: "center" }}>
              <Image
                src={"tick.svg"}
                width={74}
                height={11}
                alt=""
                style={{ width: "10px", height: "10px", marginRight: "10px" }}
              />
              <Typography
                sx={{ color: "#415156", fontSize: "12px", fontWeight: "500" }}
              >
                100% Free to join
              </Typography>
            </Box>
          </Box>
          <Box>
            <br />
            <Typography
              sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
            >
              Engage
            </Typography>
            <br />
            <Box sx={{ display: "flex", width: "100%", overflowX: "scroll" }}>
              <Link href="https://www.tiktok.com" target="_black">
                <Image
                  src={"tiktok1.svg"}
                  width={120}
                  height={182}
                  alt=""
                  style={{ margin: "10px" }}
                />
              </Link>

              <Image
                src={"tiktok2.svg"}
                width={120}
                height={182}
                alt=""
                style={{ margin: "10px" }}
              />
              <Image
                src={"tiktok1.svg"}
                width={120}
                height={182}
                alt=""
                style={{ margin: "10px" }}
              />
            </Box>
          </Box>
          <Box>
            <br />
            <Typography
              sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
            >
              The Circle
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap"
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "column",
                  width: "50%",
                  mt: 3,
                  background: "#A18DD5",
                  p: 2,
                  borderRadius: "10px"
                }}
              >
                <Image src={"forum.svg"} width={40} height={40} alt="" />
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "600",
                    mt: 2,
                    mb: 2
                  }}
                >
                  Discussion Forum
                </Typography>
                <Button
                  sx={{
                    height: "23px",
                    width: "90%",
                    borderRadius: "5px",
                    color: "#fff",
                    background: "rgba(255,255,255,0.2)"
                  }}
                >
                  Join
                </Button>
              </Box>
              <Typography sx={{ width: "50%", p: 2, color: "#415156" }}>
                Find Your Tribe Find Yourself
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "column",
                  width: "50%",
                  mt: 3,
                  background: "#0063F5",
                  p: 2,
                  borderRadius: "10px"
                }}
              >
                <Image src={"zoom.svg"} width={40} height={40} alt="" />
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "600",
                    mt: 2,
                    mb: 2
                  }}
                >
                  Zoom
                </Typography>
                <Button
                  sx={{
                    height: "23px",
                    width: "90%",
                    borderRadius: "5px",
                    color: "#fff",
                    background: "rgba(255,255,255,0.2)"
                  }}
                >
                  Join
                </Button>
              </Box>
              <Typography sx={{ width: "50%", p: 2, color: "#415156" }}>
                Question and Answer with <br />
                the Speaker
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "column",
                  width: "50%",
                  mt: 3,
                  background: "#000",
                  p: 2,
                  borderRadius: "10px"
                }}
              >
                <Image src={"x.svg"} width={40} height={40} alt="" />
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: "600",
                    mt: 2,
                    mb: 2
                  }}
                >
                  X spaces
                </Typography>
                <Button
                  sx={{
                    height: "23px",
                    width: "90%",
                    borderRadius: "5px",
                    color: "#fff",
                    background: "rgba(255,255,255,0.2)"
                  }}
                >
                  Join
                </Button>
              </Box>
              <Typography sx={{ width: "50%", p: 2, color: "#415156" }}>
                Connect With <br />
                an Expert
              </Typography>
            </Box>
          </Box>
          <Box sx={{ width: "100%" }}>
            <br />
            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <Typography
                sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
              >
                Giuides
                <br />
                <span style={{ fontSize: "10px" }}>Latest</span>
              </Typography>
              <Link href="/mmc/all">
                <Typography
                  sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
                >
                  See more
                </Typography>
              </Link>
            </Box>
            <Box
              sx={{
                width: "100%"
              }}
            >
              {/* map the grid 5 times  */}
              <Grid container>
                <Grid item xs={2} sx={{ p: 2 }}>
                  <Avatar src={"laptop.svg"} />
                </Grid>
                <Grid item xs={7} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      color: "#415156",
                      fontSize: "14px",
                      fontWeight: "600"
                    }}
                  >
                    Software Development
                  </Typography>
                  <Typography
                    sx={{
                      color: "#707070",
                      fontSize: "12px",
                      fontWeight: "400"
                    }}
                  >
                    Expert Guide
                  </Typography>
                </Grid>
                <Grid item xs={3} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontSize: "10px",
                      fontWeight: "400"
                    }}
                  >
                    {" "}
                    Read &gt;{" "}
                  </Typography>
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={2} sx={{ p: 2 }}>
                  <Avatar src={"laptop.svg"} />
                </Grid>
                <Grid item xs={7} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      color: "#415156",
                      fontSize: "14px",
                      fontWeight: "600"
                    }}
                  >
                    Web3 Design
                  </Typography>
                  <Typography
                    sx={{
                      color: "#707070",
                      fontSize: "12px",
                      fontWeight: "400"
                    }}
                  >
                    Expert Guide
                  </Typography>
                </Grid>
                <Grid item xs={3} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontSize: "10px",
                      fontWeight: "400"
                    }}
                  >
                    {" "}
                    Read &gt;{" "}
                  </Typography>
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={2} sx={{ p: 2 }}>
                  <Avatar src={"laptop.svg"} />
                </Grid>
                <Grid item xs={7} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      color: "#415156",
                      fontSize: "14px",
                      fontWeight: "600"
                    }}
                  >
                    Pay 2 earn
                  </Typography>
                  <Typography
                    sx={{
                      color: "#707070",
                      fontSize: "12px",
                      fontWeight: "400"
                    }}
                  >
                    Expert Guide
                  </Typography>
                </Grid>
                <Grid item xs={3} sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      color: "#0063F5",
                      fontSize: "10px",
                      fontWeight: "400"
                    }}
                  >
                    {" "}
                    Read &gt;{" "}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Box>
            <br />
            <Typography
              sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
            >
              Success Stories
            </Typography>
            <Box sx={{ width: "100%", display: "flex", overflowX: "scroll" }}>
              <Box
                sx={{
                  width: "80%",
                  minWidth: "200px",
                  boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px"
                }}
              >
                <Grid container>
                  <Grid item xs={3} sx={{ p: 2 }}>
                    <Avatar
                      sx={{ width: "40px", height: "40px" }}
                      src={"https://source.unsplash.com/1000x1000/?person"}
                    />
                  </Grid>
                  <Grid item xs={9} sx={{ p: 2 }}>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      John Doe
                    </Typography>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      I made $1000 in 2 weeks
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sx={{ p: 2 }}>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      I made $1000 in 2 weeks
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
              <Box
                sx={{
                  width: "80%",
                  minWidth: "200px",
                  boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px"
                }}
              >
                <Grid container>
                  <Grid item xs={3} sx={{ p: 2 }}>
                    <Avatar
                      sx={{ width: "40px", height: "40px" }}
                      src={"https://source.unsplash.com/1000x1000/?person"}
                    />
                  </Grid>
                  <Grid item xs={9} sx={{ p: 2 }}>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      John Doe
                    </Typography>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      I made $1000 in 2 weeks
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sx={{ p: 2 }}>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      I made $1000 in 2 weeks
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
              <Box
                sx={{
                  width: "80%",
                  minWidth: "200px",
                  boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px"
                }}
              >
                <Grid container>
                  <Grid item xs={3} sx={{ p: 2 }}>
                    <Avatar
                      sx={{ width: "40px", height: "40px" }}
                      src={"https://source.unsplash.com/1000x1000/?person"}
                    />
                  </Grid>
                  <Grid item xs={9} sx={{ p: 2 }}>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      John Doe
                    </Typography>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      I made $1000 in 2 weeks
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sx={{ p: 2 }}>
                    <Typography
                      sx={{
                        color: "#415156",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      I made $1000 in 2 weeks
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </Box>
            <br />
          </Box>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default MMC;
