import React from "react";
import {
  FeedCards,
  FeedContainer,
  FeedWrapper,
} from "@/styles/feedCard-styles";
import Image, { StaticImageData } from "next/image";
import Profile from "../../../public/profil.png";
import {
  MoneyCard,
  MoneySubTitle,
  MoneyTitle,
  ProfileCard,
} from "@/styles/pwa-styles";
import { Box } from "@mui/material";

interface FeedDataType {
  image: StaticImageData;
  title: string;
  text: string;
  subTitle: string;
  context: string;
  time: string;
}

const CurrencyData: FeedDataType[] = [
  {
    image: Profile,
    title: "Learn To",
    text: "Earn",
    subTitle: "Learn an income-generating skill from industry experts",
    context: "Recommend Dollar App to Your friends.",
    time: "25m ago",
  },
  {
    image: Profile,
    title: "Learn To",
    text: "Earn",
    subTitle: "Learn an income-generating skill from industry experts",
    context: "Learn how to make money with crypto.",
    time: "25m ago",
  },
];

const FeedCard = () => {
  return (
    <FeedContainer>
      <FeedWrapper>
        <FeedCards>
          {CurrencyData.map((data, index) => (
            <MoneyCard
              key={index}
              sx={{ boxShadow: 2, border: "1px solid black", width: "100%" }}
            >
              <ProfileCard>
                <Box
                  sx={{
                    borderRadius: "10%",
                    overflow: "hidden",
                    width: 100,
                    height: 120,
                  }}
                >
                  <Image
                    src={data.image}
                    height={120}
                    width={120}
                    alt="person"
                  />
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
                  {data.title}{" "}
                  <span className="currency-earn">{data.text}</span>:{" "}
                  <span className="currency-subTitle">{data.subTitle}</span>
                </MoneyTitle>
                <MoneySubTitle>
                  {data.context}
                </MoneySubTitle>
                <Box
                  sx={{
                    color: "#707070",
                    fontSize: "10px",
                    fontFamily: "Montserrat",
                  }}
                >
                  {data.time}
                </Box>
              </Box>
            </MoneyCard>
          ))}
        </FeedCards>
      </FeedWrapper>
    </FeedContainer>
  );
};

export default FeedCard;
