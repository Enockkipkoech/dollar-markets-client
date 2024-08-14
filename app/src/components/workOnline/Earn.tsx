import DefaultLayout from "@/components/layouts";
import { Box, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/router";
import Image from "next/image";

function Earn() {
  const earndata = [
    {
      icon: "/homepage2/copy.svg",
      title: "Guides",
      content:
        "Step-by-Step Success: Practical Earning Guides Easy-to-follow guides on various money-making methods.",
      link: "/Earn/guides",
      linkText: "Start Learning"
    },
    {
      icon: "/homepage2/copy.svg",
      title: "Masterclasses",
      content:
        "Level Up Your Skills: In-Depth Masterclasses Comprehensive courses taught by professionals in different earning niches. ",
      link: "/Earn/masterclasses",
      linkText: "Enroll Today"
    },
    {
      icon: "/homepage2/copy.svg",
      title: "Blogs",
      content:
        "Insider Insights: Expert Money-Making Tips Expert advice and success stories to boost your earning potential.",
      link: "/Earn/Blogs",
      linkText: "Read Now"
    }
  ];
  const router = useRouter();
  return (
    <DefaultLayout>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginBottom: "1.5rem"
        }}
      >
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontSize: "2rem",
            fontWeight: "600",
            marginTop: "2rem"
          }}
        >
          {" "}
          <span
            style={{
              color: "#D6FC3E"
            }}
          >
            Learn
          </span>{" "}
          from the{" "}
          <span
            style={{
              color: "#D6FC3E"
            }}
          >
            Best
          </span>{" "}
          <br />
          and Start Earning
        </Typography>
        <Typography sx={{ fontFamily: "DM Sans" }}>
          Explore bite-sized guides, scroll through expert tips, join video
          masterclasses, and swipe through lucrative trends.
        </Typography>
        <Box
          sx={{
            background: "#212126",
            borderRadius: "10px",
            padding: "30px 20px",
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            marginTop: "1.5rem"
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontSize: "1rem",
              fontWeight: "600"
            }}
          >
            Learn from{" "}
            <span
              style={{
                color: "#D6FC3E"
              }}
            >
              experts
            </span>
            <br /> Earn{" "}
            <span
              style={{
                color: "#D6FC3E"
              }}
            >
              Dollars
            </span>
          </Typography>
          <Box>
            <Image src="/ip2p.svg" height={100} width={150} alt="" />
          </Box>
        </Box>

        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontSize: "1.6rem",
            fontWeight: "600",
            marginTop: "1rem"
          }}
        >
          <span
            style={{
              color: "#D6FC3E",
              fontFamily: "DM Sans"
            }}
          >
            Turn Knowledge{" "}
          </span>
          into Wealth
        </Typography>
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontSize: "1rem",
            fontWeight: "400"
            // marginTop: "1rem"
          }}
        >
          Make smarter decisions like the world's top investors, track your
          journey to success with Delta
        </Typography>
        {earndata.slice(0, 2).map((data, index) => (
          <Box
            key={index}
            sx={{
              background: "#212126",
              borderRadius: "10px",
              padding: "30px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "flex-start",
              marginTop: "1rem"
            }}
          >
            <img src={data.icon} alt="" />
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1.6rem",
                fontWeight: "600"
              }}
            >
              {data.title}
            </Typography>
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1rem",
                fontWeight: "400",
                color: "#5B616E"
              }}
            >
              {data.content}
            </Typography>
            <span
              style={{
                display: "flex",
                gap: "5px",
                alignItems: "center",
                cursor: "pointer",
                color: "#D6FC3E",
                fontSize: "16px",
                fontWeight: 600,
                fontFamily: "DM Sans"
              }}
              onClick={() => router.push(data.link)}
            >
              {data.linkText}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M6 3L11 8L6 13" stroke="#D6FC3E" stroke-width="1.5" />
              </svg>
            </span>
          </Box>
        ))}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            justifyContent: "center"
          }}
        >
          <Image
            src="/homepage2/girl.png"
            alt="image"
            width={229}
            height={335}
          />
        </Box>
        {earndata.slice(2).map((data, index) => (
          <Box
            key={index}
            sx={{
              background: "#212126",
              borderRadius: "10px",
              padding: "30px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "flex-start",
              marginTop: "1rem"
            }}
          >
            <img src={data.icon} alt="" />
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1.6rem",
                fontWeight: "600"
              }}
            >
              {data.title}
            </Typography>
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1rem",
                fontWeight: "400",
                color: "#5B616E"
              }}
            >
              {data.content}
            </Typography>
            <span
              style={{
                display: "flex",
                gap: "5px",
                alignItems: "center",
                cursor: "pointer",
                color: "#D6FC3E",
                fontSize: "16px",
                fontWeight: 600,
                fontFamily: "DM Sans"
              }}
              onClick={() => router.push(data.link)}
            >
              {data.linkText}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M6 3L11 8L6 13" stroke="#D6FC3E" stroke-width="1.5" />
              </svg>
            </span>
          </Box>
        ))}
      </Box>
    </DefaultLayout>
  );
}

export default Earn;
