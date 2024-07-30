import { Box, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import { Title } from "./Homepage3";
import { JoinCardContainer, ProConatiner } from "@/styles/news-styles";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GiftCard from "@/components/growMoney/giftCardComponent";
import { CardImg } from "@/styles/guides/guides-styles";
import {
  CompBtn,
  CompeCard,
  CompSub,
  CompTitle,
} from "@/styles/sapp-styles/miniApp-styles";

const Homepage4 = () => {
  return (
    <Box>
      <Box sx={{ marginY: 4 }}>
        <Typography
          sx={{ fontFamily: "DM Sans", fontWeight: 700, fontSize: "1.3rem" }}
        >
          Dollars App Deals
        </Typography>
        <Box sx={{ width: "100%", paddingTop: "1rem" }}>
          <JoinCardContainer
            sx={{
              display: "flex",
              gap: "12px",
              width: "100%",
              background: "none",
            }}
          >
            <Image src="/cube2.svg" alt="umbrella" width={145} height={192} />
            <Box sx={{ paddingRight: "20px" }}>
              <Title sx={{ fontSize: "1.3rem" }}>
                Get Rewarded
                <br />
                for using
                <br />
                Dollars App
              </Title>
            </Box>
          </JoinCardContainer>
        </Box>
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Typography
          sx={{ fontSize: "16px", fontWeight: 400, fontFamily: "DM Sans" }}
        >
          New Tokens
        </Typography>
        <Box
          sx={{
            background: "#18181C",
            borderRadius: "8px",
            padding: "10px 9px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <Typography
            sx={{ fontFamily: "DM Sans", fontWeight: 400, fontSize: "14px" }}
          >
            GeekAI is launching its mainnnet and native token $GAI on Aug 5
            2024. Sign Up to PRO and start farming to starting accumulating $GAI
            tokens.
          </Typography>
          <Box
            sx={{
              color: "#575B66",
              fontFamily: "DM Sans",
              fontSize: "12px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span>Partnership</span>&nbsp;&#xb7;&nbsp;<span>10 days</span>
            &nbsp;&#xb7;&nbsp;
            <span>Airdrops</span>
          </Box>
        </Box>
      </Box>
      <JoinCardContainer sx={{ marginY: 3, padding: "30px 20px" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            flexDirection: "column",
            gap: "9px",
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontWeight: 700,
              fontSize: "18px",
            }}
          >
            Join Our Airdrops
            <br /> Program & Earn $$
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#212126",
              padding: "7px 12px",
              borderRadius: "38px",
            }}
          >
            <span className="time">
              <AccessTimeIcon sx={{ width: "20px", height: "20px" }} />
              Ends in 10h:51m:24s
            </span>
          </Box>
        </Box>
        <Image src="/Umbrella.svg" alt="umbrella" width={100} height={116} />
      </JoinCardContainer>
      <Box>
        <CompeCard sx={{ padding: "30px 20px" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CompTitle>Invite Your Friends</CompTitle>
            <CompSub
              sx={{
                color: "#575B66",
                fontWeight: 400,
                width: "220px",
                paddingBottom: "1rem",
              }}
            >
              Get 10% in sign up bonuses when your referrals start copy trading
            </CompSub>
            <CompBtn>Invite</CompBtn>
          </Box>
          <Box sx={{ paddingRight: "1rem" }}>
            <Image src="/Prize.svg" height={100} width={70} alt="" />
          </Box>
        </CompeCard>
      </Box>
      <Box
        sx={{
          marginY: 3,
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <Typography
          sx={{ fontSize: "16px", fontWeight: 400, fontFamily: "DM Sans" }}
        >
          Partnerships
        </Typography>
        <ProConatiner>
          <CardImg>
            <Image src="/cyber.png" alt="blogs img" width={337} height={150} />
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
                <span className="upgrade">Upgrade to Access</span>
                <span className="subs">
                  This subscription is auto-renewable
                </span>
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
                  Partnership with Dile Tech&nbsp;&#xb7;&nbsp;3 days left
                </span>
                <span className="event">Event</span>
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
      </Box>
    </Box>
  );
};

export default Homepage4;
