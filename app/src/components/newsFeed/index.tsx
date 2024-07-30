import React from "react";
import {
  JoinCardContainer,
  NewsBox,
  NewsCard,
  NewsContainer,
  NewsData,
  NewsLabel,
  NewsSubtitles,
  NewsText,
  NewsTitle,
  NewsWrapper,
  ProConatiner
} from "@/styles/news-styles";
import Image from "next/image";
import { Box, Skeleton } from "@mui/material";
import { useQuery } from "@apollo/client";
import { GET_LATEST_NEWS } from "@/queries/news";
import Link from "next/link";
import NewsLoader from "./newsLoader";
import { BlogsCardContainer } from "@/styles/guides/blogs-styles";
import { CardImg } from "@/styles/guides/guides-styles";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import GiftCard from "../growMoney/giftCardComponent";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
interface NewsProps {
  icon: string;
  category: string;
  time: string;
  text: string;
  bgImage: string;
  link: string;
}
const newsData: NewsProps[] = [
  {
    bgImage:
      "https://cdn2.ramseysolutions.net/dynamic-webp/media/blog/career/career-advice/where-do-you-see-yourself-in-5-years.jpg/640w.webp",
    icon: "https://download.logo.wine/logo/Shopify/Shopify-Logo.wine.png",
    category: "Usdc",
    time: "Jun 12, 2024",
    text: "How To Be Successful: Essential Tips for Success in Life",
    link: "https://www.shopify.com/blog/how-to-become-successful"
  },

];

const NewsFeed = () => {
  const { data, refetch, loading, error } = useQuery(GET_LATEST_NEWS);

  return (
    <NewsContainer>
      <NewsWrapper>
        <NewsBox>
          <NewsTitle>News & Updates</NewsTitle>
          <NewsLabel>
            Latest
            <Image src="/sortIcon.svg" height={15} width={22} alt="latest" />
          </NewsLabel>
        </NewsBox>

        <JoinCardContainer
          sx={{
            background: "inherit",
            gap: "40px",
            justifyContent: "flex-start"
          }}
        >
          <Image src="/cube2.svg" alt="umbrella" width={125} height={176} />
          <Box>
            <span className="title">Get Rewarded </span>
            <br />
            <span className="title">for using</span>
            <br />

            <span className="title">Dollars App</span>
          </Box>
        </JoinCardContainer>
        {newsData.slice(0, 1).map((blogs, index) => (
          <BlogsCardContainer
            key={index}
            onClick={() => {
              window.open(blogs.link, "_blank", "noopener,noreferrer");
            }}
          >
            <CategoryTitle>
              <Image
                src={blogs.icon}
                height={15}
                width={15}
                alt="moreIcon"
                style={{ borderRadius: "50%" }}
              />
              <span className="author">
                {blogs.category} {blogs.time}
              </span>
            </CategoryTitle>
            {/* <CardImg>
              <Image
                src={blogs.image}
                alt="blogs img"
                width={337}
                height={100}
              />
            </CardImg> */}
            <span className="desc">{blogs.text}</span>
          </BlogsCardContainer>
        ))}
        <JoinCardContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              flexDirection: "column",
              gap: "5px",
              backgroundImage: "url(/umbrella.svg)",
            }}
          >
            <span className="title">Join Our Airdrops Program & Earn $$</span>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#212126",
                padding: "4px 12px",
                borderRadius: "38px"
              }}
            >
              <span className="time">
                <AccessTimeIcon sx={{ width: "13px", heigth: "13px" }} />
                Ends in 10h:51m:24s
              </span>
            </Box>
          </Box>
          <Image src="/umbrella.png" alt="umbrella" width={100} height={116} />
        </JoinCardContainer>
        <Box>
          <GiftCard
            title="Invite Your Friends"
            subtitle="Get $20 gift box"
            buttonText="Invite"
            imageUrl="/Prize.png"
            imageAlt="Prize Image"
          />
        </Box>
        <ProConatiner>
          <CardImg>
            <Image src="/cyber.png" alt="blogs img" width={337} height={100} />
          </CardImg>
          <Box
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              borderRadius: "8px",
              padding: "10px 9px"
            }}
          >
            <Box
              sx={{
                width: "37.13px",
                Height: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "5px",
                // gap: "5px",
                backgroundColor: "#D6FC3E",
                color: "#131316",
                fontSize: "12.8px",
                fontWeigth: 700
              }}
            >
              PRO
            </Box>
            <span className="upgrade">Upgrade to Access</span>
            <span className="subs">This subscription is auto-renewable</span>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "10px"
              }}
            >
              <span className="partner">
                Partnership with Dila Tech · 3 days left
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
        </ProConatiner>

        {newsData.map((news, index) => (
          <BlogsCardContainer
            key={index}
            onClick={() => {
              window.open(news.link, "_blank", "noopener,noreferrer");
            }}
          >
            <CategoryTitle>
              <Image
                src={news.icon}
                height={15}
                width={15}
                alt="moreIcon"
                style={{ borderRadius: "50%" }}
              />
              <span className="author">
                {news.category} {news.time}
              </span>
            </CategoryTitle>
            <CardImg>
              <Image
                src={news.bgImage}
                alt="blogs img"
                width={337}
                height={100}
              />
            </CardImg>
            <span className="desc">{news.text}</span>
          </BlogsCardContainer>
        ))}
        {loading && <NewsLoader />}

        {data?.news.map((newsItem, index) => (
          <Link href={newsItem.link} target="__blank">
            <NewsCard key={index}>
              <NewsData>
                <NewsSubtitles>
                  <Box>{newsItem.date}</Box>
                </NewsSubtitles>
                <NewsText>{newsItem.title}</NewsText>
              </NewsData>
              <Box>
                <Image
                  src={newsItem.imageUrl}
                  height={85}
                  width={85}
                  alt="news"
                  objectFit="contain"
                  style={{ borderRadius: "5px" }}
                />
              </Box>
            </NewsCard>
          </Link>
        ))}
      </NewsWrapper>
    </NewsContainer>
  );
};

export default NewsFeed;
