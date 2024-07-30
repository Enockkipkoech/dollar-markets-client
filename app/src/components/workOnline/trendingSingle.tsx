import React from "react";
import {
  CategoryText,
  CategoryTitle,
  TrendingBox,
  TrendingCard,
  TrendingCategory,
  TrendingContainer,
  TrendingTitle,
  TrendingWrapper,
} from "@/styles/workOnline/trendingNews-styles";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { BlogsImgContainer, Blogscard } from "@/styles/OnlineWork-styles";
import { Container } from "../mmcCard/CommonCard";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import SocialMediaFeed from "../feedCard/socialMediaFeed";
import { useRouter } from "next/router";
import { LinkAnchor } from "@/styles/common-styles";

interface NewsItem {
  icon: string;
  title: string;
  time: string;
  text: string;
  link: string;
  author: string;
  image: string;
}

const newsData: NewsItem[] = [
  {
    icon: "https://www.the-star.co.ke/publication/custom/static/logo.png",
    title: "The Star",
    time: "27 June 2024",
    text: "US lauds Ruto for withdrawing Finance Bill, pledging dialogue",
    author: "BRIAN ORUTA",
    link: "https://www.the-star.co.ke/news/2024-06-27-us-lauds-ruto-for-withdrawing-finance-bill-pledging-dialogue/",
    image:
      "https://lh3.googleusercontent.com/vOMWulc68TPNqtV0R8qlCGxxhR4NBmf-F6sSlcY0tsSgMugVaZD6_TaYUDEjmpgR8nGoQnAK-OLphFBp245fc1pRlIPOq1002gq0P1KlCg=s586",
  },
  {
    icon: "https://www.the-star.co.ke/publication/custom/static/logo.png",
    title: "The Star",
    time: "27 June 2024",
    text: "Why Ruto's humbling shows power of African youth",
    author: "BBC News",
    link: "https://www.the-star.co.ke/news/2024-06-27-why-rutos-humbling-shows-power-of-african-youth/",
    image:
      "https://lh3.googleusercontent.com/vJrCOA2qYDh_FM1mV0O5iY5ZrxVF7KT3KZPkHteFTwfsMEQtPLP6qLlHxPGOGXnXT5PZ9N1albnPHYb3nJsKDy_UXQ3_oreeLcHdz3vtqg=s645",
  },
  {
    icon: "https://creativekigen.com/wp-content/uploads/2023/08/Creative-Kigen-Website-Logo-2024-01.png",
    title: "CREATIVE K",
    time: "",
    text: "25 Best Online Business Ideas in Kenya For 2024",
    author: "CREATIVE K",
    link: "https://creativekigen.com/25-best-online-business-ideas-in-kenya/",
    image:
      "https://creativekigen.com/wp-content/uploads/2021/12/Online-Business-Ideas-in-Kenya17.jpg",
  },
];

const blogsData: NewsItem[] = [
  {
    icon: "https://centwarrior.com/wp-content/uploads/2023/10/Cent-Warrior-Logo-06.png",
    title: "CENT WARRIOR",
    time: "",
    text: "How to Make 10k in 3 Months (16 Foolproof Ideas!)",
    author: "Centworrior",
    link: "https://centwarrior.com/how-to-make-10k-in-3-months/",
    image:
      "https://centwarrior.com/wp-content/uploads/2024/01/how-to-make-10k-in-3-months.jpg",
  },
  {
    icon: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    title: "Tuko",
    time: "November 15, 2023",
    text: "Kenyan Man Becomes Millionaire ...",
    author: "Japhet Ruto",
    link: "https://www.tuko.co.ke/business-economy/528045-kenyan-man-millionaire-investing-k-sh-300-bitcoin/",
    image:
      "https://netstorage-tuko.akamaized.net/images/c8d154abe3ab27bf.jpg?imwidth=720",
  },
];

const TrendingSingle: React.FC = () => {
  const router = useRouter();

  return (
    <TrendingContainer>
      <TrendingWrapper>
        <TrendingCard>
          <TrendingBox>
            <TrendingTitle sx={{ position: "relative" }}>
              <Image src="/Fire.svg" height={15} width={15} alt="moreIcon" />
              <LinkAnchor id="make-money-trends" />
              <Box>make Money Trend Today</Box>
            </TrendingTitle>
            <Box>
              <Typography
                sx={{ color: "#575B66", fontSize: "12px", fontWeight: "400" }}
                onClick={() => {
                  router.push("/workOnline/newsTrends");
                }}
              >
                See more
              </Typography>
              {/* <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} /> */}
            </Box>
          </TrendingBox>
          {newsData.map((news, index) => (
            <TrendingCategory
              key={index}
              onClick={() => {
                window.open(news.link, "_blank", "noopener,noreferrer");
              }}
            >
              <CategoryTitle>
                <Image src={news.icon} height={15} width={15} alt="moreIcon" />
                <Box>
                  {news.title}&#xa0;&#183;&#xa0;<span>{news.time}</span>{" "}
                </Box>
              </CategoryTitle>
              <CategoryText>{news.text}</CategoryText>
            </TrendingCategory>
          ))}

          <Container>
            {blogsData.map((blogs, index) => (
              <Blogscard
                key={index}
                onClick={() => {
                  window.open(blogs.link, "_blank", "noopener,noreferrer");
                }}
              >
                <BlogsImgContainer bgImage={blogs.image} />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    padding: "12px 0 0 0",
                  }}
                >
                  <CategoryTitle>
                    <Image
                      src={blogs.icon}
                      height={15}
                      width={15}
                      alt="moreIcon"
                    />
                    <Box>
                      <span className="title">{blogs.title}</span>
                    </Box>
                  </CategoryTitle>
                  <span className="text">{blogs.text}</span>
                  <NewsSocials sx={{ marginTop: "5px" }}>
                    <SocialMediaFeed
                      initialLikeCount={1}
                      initialShareCount={2}
                      iconSize={12}
                      fontSize={10}
                      fontFamily="Arial"
                    />
                  </NewsSocials>
                </Box>
              </Blogscard>
            ))}
          </Container>
        </TrendingCard>
      </TrendingWrapper>
    </TrendingContainer>
  );
};

export default TrendingSingle;
