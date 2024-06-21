import React from "react";
import {
  FeedCards,
  FeedContainer,
  FeedWrapper
} from "@/styles/feedCard-styles";
import Image from "next/image";
import Profile from "../../../public/profil.png";
import Crypto from "../../../public/Crypo.svg";
import {
  MoneyCard,
  MoneySubTitle,
  MoneyTitle,
  ProfileCard
} from "@/styles/pwa-styles";
import { Box } from "@mui/material";
import FeedCarousel from "./feedCarousel";
import SocialMediaFeed from "./socialMediaFeed";
import { useRouter } from "next/router";

const FeedCard = () => {
  const router = useRouter();

  const handleCardClick = (category: string) => {
    router.push({
      pathname: "/singleFeed",
      query: { category }
    });
  };
  return (
    <FeedContainer>
      <FeedWrapper>
        <FeedCards>
          <MoneyCard
            sx={{ boxShadow: 2, border: "1px solid white" }}
            onClick={() => handleCardClick("Digital Marketing")}
          >
            <ProfileCard>
              <Box
                sx={{
                  borderRadius: "10%",
                  overflow: "hidden",
                  width: 100,
                  height: 120
                }}
              >
                <Image src={Profile} height={120} width={120} alt="person" />
              </Box>
            </ProfileCard>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                maxWidth: "220px",
              }}
            >
              <MoneyTitle>
                Learn To
                <span className="currency-earn"> Earn</span>:{" "}
                <span className="currency-subTitle">
                  Learn an income-generating skill from industry experts
                </span>
              </MoneyTitle>
              <MoneySubTitle>
                Learn how to make money with crypto.
              </MoneySubTitle>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  pt: "5px"
                }}
              >
                <Box
                  sx={{
                    color: "#707070",
                    fontSize: "10px",
                    fontFamily: "Montserrat"
                  }}
                >
                  25m ago
                </Box>
                <Box>
                  <SocialMediaFeed />
                </Box>
              </Box>
            </Box>
          </MoneyCard>
          <FeedCarousel />
          <MoneyCard sx={{ boxShadow: 2, border: "1px solid white" }}>
            <ProfileCard>
              <Box
                sx={{
                  borderRadius: "10%",
                  overflow: "hidden",
                  width: 100,
                  height: 120
                }}
              >
                <Image src={Crypto} height={120} width={100} alt="person" />
              </Box>
            </ProfileCard>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                maxWidth: "220px"
              }}
            >
              <MoneyTitle>
                Making
                <span className="currency-earn"> KES 10-10K</span>:{" "}
                <span className="currency-subTitle">passive income</span>
              </MoneyTitle>
              <MoneySubTitle>
                Learn how to make money with crypto.
              </MoneySubTitle>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  pt: "5px"
                }}
              >
                <Box
                  sx={{
                    color: "#707070",
                    fontSize: "10px",
                    fontFamily: "Montserrat"
                  }}
                >
                  25m ago
                </Box>
                <Box>
                  <SocialMediaFeed />
                </Box>
              </Box>
            </Box>
          </MoneyCard>
        </FeedCards>
      </FeedWrapper>
    </FeedContainer>
  );
};

export default FeedCard;
