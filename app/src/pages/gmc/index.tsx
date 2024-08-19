import DefaultLayout from "@/components/layouts";
import React from "react";
import Image from "next/image";
import { Box, Button, Typography, styled } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import { LandingCardContainer } from "@/styles/landing-styles";
import { useRouter } from "next/router";
import withAuth from "@/wraps/withAuth";
function GMC() {
  const router = useRouter();
  const article_data = [
    {
      title: "Copy trading",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Save and earn",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Copy trading",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
    {
      title: "Copy trading",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
    },
  ];
  return (
    <>
      <DefaultLayout>
        <Box sx={{ width: "95%", margin: "auto" }}>
          <Image
            src={"https://source.unsplash.com/1000x900/?data"}
            alt="GMC"
            width={500}
            height={500}
            style={{
              width: "100%",
              height: "200px",
              margin: "auto",
              marginTop: "20px",
              borderRadius: "10px",
            }}
          />
          {article_data.map((item, index) => {
            return (
              <LandingCardContainer>
                <img
                  src="/landing/image.png"
                  alt="profile"
                  style={{ width: "80px", height: "80px" }}
                />
                <Box
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    justifyContent: "start",
                    alignItems: "start",
                  }}
                >
                  <span
                    className="sub-header"
                    style={{
                      fontSize: "14px",
                      color: "#415156",
                      fontWeight: "500",
                    }}
                  >
                    Copy trading
                  </span>
                  <span className="landing-text" style={{ fontSize: "12px" }}>
                    Mimic our pro expert traders, earn with Dollar App... Easy
                    follow, smart trades.
                  </span>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      variant="caption"
                      style={{
                        fontSize: "9px",
                        background: "#F0F0F0",
                        color: "#16930C",
                        padding: "4px",
                        borderRadius: "5px",
                        fontWeight: "500",
                        marginRight: "10px",
                      }}
                    >
                      Learn more
                    </Typography>
                    <Typography
                      variant="caption"
                      style={{
                        fontSize: "9px",
                        background: "#F0F0F0",
                        color: "#16930C",
                        padding: "4px",
                        borderRadius: "5px",
                        fontWeight: "500",
                        marginRight: "10px",
                      }}
                    >
                      Learn more
                    </Typography>

                    <Typography
                      variant="caption"
                      style={{
                        fontSize: "9px",
                        background: "#F0F0F0",
                        color: "#16930C",
                        padding: "4px",
                        borderRadius: "5px",
                        fontWeight: "500",
                        marginRight: "10px",
                      }}
                    >
                      Learn more
                    </Typography>
                  </Box>
                </Box>
              </LandingCardContainer>
            );
          })}
        </Box>
        <BlueButton
          sx={{
            position: "absolute",
            bottom: 65,
            margin: "auto",
            width: "95%",
            ml: "2.5%",
          }}
          onClick={() => {
            router.push("/gmc/select");
          }}
        >
          Grow $$
        </BlueButton>
      </DefaultLayout>
    </>
  );
}

export default withAuth(GMC);
