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
    icon: "https://d3iuzwoiyg9qa8.cloudfront.net/version5/images/small-header-logo.svg",
    title: "Coin Gabbar",
    time: "15-Jul-2024",
    text: "TapSwap Secrets",
    author: "Sakshi Jain",
    link: "https://www.coingabbar.com/en/crypto-blogs-details/tapswap-daily-codes-tips-to-get-ahead-in-tap-to-earn-game",
    image:
      "https://d3iuzwoiyg9qa8.cloudfront.net/webadmin/storage/public/posts/July2024/S2Li3V8cnT28xgj9HRPmRVwl5ZkuH9WXlbEc9azi.webp",
  },
  {
    icon: "https://d3iuzwoiyg9qa8.cloudfront.net/version5/images/small-header-logo.svg",
    title: "Coin Gabbar",
    time: "7-Jul-2024",
    text: "Unlock Hamster Kombat's Daily Combo & Cipher",
    author: "Sakshi Jain",
    link: "https://www.coingabbar.com/en/crypto-blogs-details/unlock-hamster-kombats-daily-combo-and-cipher",
    image:
      "https://d3iuzwoiyg9qa8.cloudfront.net/webadmin/storage/public/posts/July2024/tDIUDN84Hr9vx8WTb332OSQoZP5hgc5tZ08QzVv7.webp",
  },
  {
    icon: "https://www.bankrate.com/2023/07/26183126/popular-investment-trends-right-now.jpeg?auto=webp&optimize=high&crop=16:9&width=912",
    title: "Bankrate",
    time: "July 14, 2024",
    text: "5 popular investment trends for the second half of 2024",
    author: "Giovanny Moreano",
    link: "https://www.bankrate.com/investing/investing-trends-right-now/",
    image:
      "https://www.bankrate.com/2023/07/26183126/popular-investment-trends-right-now.jpeg?auto=webp&optimize=high&crop=16:9&width=912",
  },
  {
    icon: "https://cdn.shopify.com/s/files/1/0070/7032/files/how_20to_20make_20money_20online_20for_20beginners.png?v=1722517555",
    title: "Shopify",
    time: "August 1, 2024",
    text: "How To Make Money Online for Beginners: 28 Easy Ideas (2024)",
    author: "Dayna Winter",
    link: "https://www.shopify.com/blog/make-money-online-for-beginners",
    image:
      "https://cdn.shopify.com/s/files/1/0070/7032/files/how_20to_20make_20money_20online_20for_20beginners.png?v=1722517555",
  },
  {
    icon: "https://d26oc3sg82pgk3.cloudfront.net/files/media/edit/image/46329/article_full%401x.png",
    title: "BackStage",
    time: "July 31, 2024",
    text: "How to Go Viral + Earn Money With Facebook Reels",
    author: "Diep Tran",
    link: "https://www.backstage.com/magazine/article/facebook-reels-how-to-get-paid-74792/",
    image:
      "https://d26oc3sg82pgk3.cloudfront.net/files/media/edit/image/46329/article_full%401x.png",
  },
  {
    icon: "https://cimg.co/p/2/crypto-news-logo-full.svg",
    title: "CryptoNews",
    time: "August 6, 2024",
    text: "10 Ways to Make Money with Cryptocurrency in 2024",
    author: "Alan Draper",
    link: "https://cryptonews.com/cryptocurrency/how-to-make-money-with-cryptocurrency/",
    image:
      "https://cimg.co/news/88912/223485/make-money-with-cryptocurrency.jpg",
  },

];

const blogsData: NewsItem[] = [
  {
    icon: "https://cimg.co/p/2/crypto-news-logo-full.svg",
    title: "CryptoNews",
    time: "August 6, 2024",
    text: "10 Ways to Make Money with Cryptocurrency in 2024",
    author: "Alan Draper",
    link: "https://cryptonews.com/cryptocurrency/how-to-make-money-with-cryptocurrency/",
    image:
      "https://cimg.co/news/88912/223485/make-money-with-cryptocurrency.jpg",
  },
  {
    icon: "https://influencermarketinghub.com/wp-content/uploads/2022/02/Logo_IMH.svg",
    title: "Influencer Marketing Hub",
    time: "July 31st, 2024",
    text: "8 Best Courses to Learn How to Make Money Online",
    author: "Influencer Marketing Hub",
    link: "https://influencermarketinghub.com/courses-how-to-make-money/",
    image:
      "https://influencermarketinghub.com/wp-content/uploads/2024/07/banner_68_1720697785.webp",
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
