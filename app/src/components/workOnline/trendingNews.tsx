import React, { useEffect, useState } from "react";
import {
  CategoryText,
  CategoryTitle,
  TrendingBox,
  TrendingCard,
  TrendingCategory,
  TrendingContainer,
  TrendingTitle,
  TrendingWrapper
} from "@/styles/workOnline/trendingNews-styles";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import {
  WorkOnlineCard,
  ImageWrapper,
  CardData,
  NewsHeader,
  NewsUpdate,
  IconWrapper,
  NewsSubtitle,
  FollowBtn,
  MainNews,
  NewsSocials
} from "@/styles/workOnline/liveNews-styles";
import SocialMediaFeed from "../feedCard/socialMediaFeed";
import NewsCollection from "./newsCollection";
import {
  BootcampWrapper,
  BootcampCard,
  MentorshipCard,
  ImgContainer,
  MentorshipContent
} from "@/styles/workOnline/makeMoney-styles";
import { Container } from "../mmcCard/CommonCard";
import { useQuery } from "@apollo/client";
import { GET_POSTS } from "@/queries/posts";
// import { GET_LATEST_NEWS } from "@/queries/news";

interface NewsItem {
  icon: string;
  category: string;
  time: string;
  text: string;
}

const newsData: NewsItem[] = [
  {
    icon: "/NG.svg",
    category: "Nairobi Gossip",
    time: "1min",
    text: "Kenyan Prince flaunts Millions of Cash in his Mansion, Says Forex Trading is King"
  },
  {
    icon: "/KQ.svg",
    category: "Kenyans.co.ke",
    time: "23min",
    text: "Popular DJ reveals secrets to his success in the music industry"
  },
  {
    icon: "/NN.svg",
    category: "Nairobi News",
    time: "30min",
    text: "Local artist makes it big internationally, shares inspiring story"
  }
];

const TrendingNews: React.FC = () => {

  const [showAll,setShowAll] = useState(false)
  const {
    data: posts,
    loading: loadingPosts,
    error: errorPosts,
    refetch: refetchPosts
  } = useQuery(GET_POSTS);

//   const post = posts?.news || [];

//   // TODO:add useEffect to refecth data after a certain period of time
//   useEffect(() => {
// // refecth data after 5 minutes
//     const interval = setInterval(() => {
//       refetchPosts();
//     }, 300000);
//   }
//   , [posts]);
  return (
    <TrendingContainer>
      <TrendingWrapper>
        <TrendingCard>
          <Typography
            variant="h6"
            sx={{ color: "#FFFFFF", fontWeight: "bold", fontSize: "18px" }}
          >
            Around The Web
          </Typography>

          <Box
            sx={{
              background: "#18181C",
              padding: "5px 5px",
              borderRadius: "5px"
            }}
          >
            <TrendingBox>
              <TrendingTitle>
                <Image
                  src="/Fire.svg"
                  height={15}
                  width={15}
                  alt="moreIcon"
                  style={{ color: "red" }}
                />
                <Box>Trending</Box>
              </TrendingTitle>
              <Box>
                <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
              </Box>
            </TrendingBox>
            {/* {newsData.map((news, index) => (
              <TrendingCategory key={index}>
                <CategoryTitle>
                  <Image
                    src={news.icon}
                    height={16}
                    width={16}
                    alt="moreIcon"
                  />
                  <Box
                    sx={{
                      color: "#575B66",
                      fontWeight: 400,
                      fontSize: "12px"
                    }}
                  >
                    {news.category}&#xa0;&#183;&#xa0;<span>{news.time}</span>{" "}
                  </Box>
                </CategoryTitle>
                <CategoryText>{news.text}</CategoryText>
              </TrendingCategory>
            ))} */}
          </Box>
          {/* {posts?.map((news, index) => (
            <WorkOnlineCard
              key={index}
              onClick={() => {
                window.open(news.link, "_blank", "noopener,noreferrer");
              }}
            >
              <ImageWrapper>
                <Image
                  src={news.imageUrl}
                  layout="responsive"
                  width={150}
                  height={150}
                  alt="profPic"
                />
              </ImageWrapper>
              <CardData>
                <Box>
                  <NewsHeader>
                    <NewsUpdate>
                      <NewsSubtitle>
                        
                        <span> {news.date}</span>
                      </NewsSubtitle>
                    </NewsUpdate>
                    <FollowBtn>Follow +</FollowBtn>
                  </NewsHeader>
                  <MainNews>{news.title}</MainNews>
                </Box>
                <NewsSocials>
                  <SocialMediaFeed
                    initialLikeCount={news.likes}
                    // initialMessageCount={12}
                    initialShareCount={news.shares}
                    iconSize={20}
                    fontSize={12}
                    fontFamily="Arial"
                  />
                </NewsSocials>
              </CardData>
            </WorkOnlineCard>
          ))}
         {post.length > 3 && (
            <Box
              onClick={() => setShowAll(!showAll)}
              sx={{
                cursor: "pointer",
                color: "#D6FC3E",
                textAlign: "right",
                margin: "10px 0",
                fontFamily:"Segoe UI"
              }}
            >
              {showAll ? "See Less" : "See More"}
            </Box>
          )}
          {/* <WorkOnlineCard sx={{ border: "none" }}>
            <ImageWrapper>
              <Image
                src="/TukoPic.png"
                layout="responsive"
                width={150}
                height={100}
                alt="profPic"
              />
            </ImageWrapper>
            <CardData>
              <Box>
                <NewsHeader>
                  <NewsUpdate>
                    <IconWrapper>
                      <Image
                        src="/TukoIcon.svg"
                        layout="fill"
                        objectFit="contain"
                        alt="icon"
                      />
                    </IconWrapper>
                    <NewsSubtitle>
                      Tuko.co.ke
                      <span>&#x0323; 3d</span>
                    </NewsSubtitle>
                  </NewsUpdate>
                  <FollowBtn>Follow +</FollowBtn>
                </NewsHeader>
                <MainNews>
                  20 trustworthy online money making sites in Kenya in 2022
                </MainNews>
              </Box>
              <NewsSocials>
                <SocialMediaFeed
                  initialLikeCount={23}
                  // initialMessageCount={12}
                  initialShareCount={32}
                  iconSize={20}
                  fontSize={12}
                  fontFamily="Arial"
                />
              </NewsSocials>
            </CardData>
          </WorkOnlineCard> */}

          <NewsCollection />
          <BootcampWrapper sx={{ flexDirection: "column", gap: "10px" }}>
            <Typography
              variant="h6"
              sx={{ color: "#FFFFFF", fontWeight: "400", fontSize: "18px" }}
            >
              Mentorships
            </Typography>
            <BootcampCard sx={{ background: "inherit", padding: "0px" }}>
              <Container>
                {/* links to push them to the calendlypage  */}
                <MentorshipCard
                  onClick={() => {
                    window.open(
                      "https://calendly.com/d/cn6t-svk-y5y/speak-to-an-expert",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  <ImgContainer bgImage="mentor.png/" />
                  <MentorshipContent>
                    <Box
                      sx={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "center"
                      }}
                    >
                      <Image src={"/ng.svg"} width={13} height={10} alt="" />
                      <span className="ngenitext">By NGENI LABS</span>
                    </Box>
                    <span className="contenttext">
                      Software Development Mentorship
                    </span>
                  </MentorshipContent>
                </MentorshipCard>
                <MentorshipCard
                  onClick={() => {
                    window.open(
                      "https://calendly.com/d/cn6t-svk-y5y/speak-to-an-expert",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                >
                  <ImgContainer bgImage="mentor.png/" />
                  <MentorshipContent>
                    <Box
                      sx={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "center"
                      }}
                    >
                      <Image src={"/ng.svg"} width={13} height={10} alt="" />
                      <span className="ngenitext">By NGENI LABS</span>
                    </Box>
                    <span className="contenttext">
                      AI For Humanity Mentorship
                    </span>
                  </MentorshipContent>
                </MentorshipCard>
              </Container>
            </BootcampCard>
          </BootcampWrapper>
        </TrendingCard>
      </TrendingWrapper>
    </TrendingContainer>
  );
};

export default TrendingNews;
