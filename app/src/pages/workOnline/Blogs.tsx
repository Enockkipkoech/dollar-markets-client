import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
import DefaultLayout from "@/components/layouts";
import { Container } from "@/components/mmcCard/CommonCard";
import { newsData } from "@/components/workOnline/MoneyBlogs";
import { BlogsCardContainer } from "@/styles/guides/blogs-styles";
import { CardImg, GuideContainer } from "@/styles/guides/guides-styles";
import {
  Blogscard,
  BlogsImgContainer,
  OnlineWorkContainer,
  OnlineWorkWrapper
} from "@/styles/OnlineWork-styles";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import {
  CategoryTitle,
  TrendingCard
} from "@/styles/workOnline/trendingNews-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

interface NewsItem {
  icon: string;
  category: string;
  time: string;
  text: string;
  bgImage: string;
  link: string;
}
const Blogs = () => {
  const blogsData: NewsItem[] = [
    {
      bgImage:
        "https://cdn.shopify.com/s/files/1/0070/7032/files/how_20to_20be_20successful_1848x970.png?v=1718060629",
      icon: "https://download.logo.wine/logo/Shopify/Shopify-Logo.wine.png",
      category: "Shopify",
      time: "Jun 12, 2024",
      text: "How To Be Successful: Essential Tips for Success in Life",
      link: "https://www.shopify.com/blog/how-to-become-successful"
    },
    {
      bgImage:
        "https://cdn.shopify.com/s/files/1/0070/7032/files/how_20to_20start_20an_20online_20boutique_20with_20no_20money.png?v=1702486139",
      icon: "https://download.logo.wine/logo/Shopify/Shopify-Logo.wine.png",
      category: "Shopify",
      time: "Jun 12, 2024",
      text: "$200/Day working Online. Is it Possible",
      link: "https://www.shopify.com/blog/117806725-how-to-launch-an-online-store-with-no-cash-investment"
    },
    {
      bgImage:
        "https://cdn2.ramseysolutions.net/dynamic-webp/media/blog/career/career-advice/where-do-you-see-yourself-in-5-years.jpg/640w.webp",
      icon: "https://cdn.ramseysolutions.net/media/rscom/logos/masthead-logo-ramsey.svg",
      category: "Ramsey Solutions",
      time: "Jun 11, 2024",
      text: "$200/Day working Online. Is it Possible",
      link: "https://www.ramseysolutions.com/career-advice/where-do-you-see-yourself-in-5-years"
    }
  ];
  return (
    <DefaultLayout>
      <GuideContainer>
        <Box
          sx={{
            fontFamily: "DM Sans",
            width: "100%",
            color: "#FFFFFF",
            fontSize: "18px",
            fontWeight: "400",
            textAlign: "flex-start"
          }}
        >
          Make Money Blogs
        </Box>
        {/* TODO: slicing the first object of the arry */}
        {newsData.slice(0, 1).map((blogs, index) => (
          <BlogsCardContainer
            key={index}
            onClick={() => {
              window.open(blogs.link, "_blank", "noopener,noreferrer");
            }}
          >
            <CategoryTitle
              
            >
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
            <CardImg>
              <Image
                src={blogs.bgImage}
                alt="blogs img"
                width={337}
                height={100}
              />
            </CardImg>
            <span className="desc">{blogs.text}</span>
          </BlogsCardContainer>
        ))}
        {/* <BlogsCardContainer>
          <CategoryTitle>
            <Image src="/ng.svg" height={15} width={15} alt="moreIcon" />
            <span className="author">Decrypt · 23h · USDC</span>
          </CategoryTitle>
          <CardImg>
            <Image
              src="/guides/smile.png"
              alt="blogs img"
              width={337}
              height={100}
            />
          </CardImg>
          <span className="desc">
            Miami Crypto Aspirations <br /> Boosted by Borderless Capital’s $25
            Milion Fund
          </span>
        </BlogsCardContainer> */}

        <Box
          sx={{
            width: "100%",
            color: "#FFFFFF",
            fontSize: "18px",
            fontWeight: "400",
            textAlign: "flex-start"
          }}
        >
          Most Viewed
        </Box>

        <OnlineWorkWrapper>
          <Container>
            {newsData.slice(1, 3).map((blogs, index) => (
              <Blogscard
                key={index}
                onClick={() => {
                  window.open(blogs.link, "_blank", "noopener,noreferrer");
                }}
              >
                <BlogsImgContainer bgImage={blogs.bgImage} />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    padding: "12px 0 0 0"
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
                    <Box>
                      <span className="title">
                        {blogs.category.slice(0, 10) +
                          (blogs.category.length > 10 ? "..." : "")}
                        &#8226;
                        {blogs.time}
                      </span>
                    </Box>
                  </CategoryTitle>
                  <span className="text">
                    {blogs.text.slice(0, 40) +
                      (blogs.text.length > 40 ? "..." : "")}
                  </span>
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
        </OnlineWorkWrapper>

        {newsData.slice(3).map((blogs, index) => (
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
            <CardImg>
              <Image
                src={blogs.bgImage}
                alt="blogs img"
                width={337}
                height={100}
              />
            </CardImg>
            <span className="desc">{blogs.text}</span>
          </BlogsCardContainer>
        ))}
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Blogs;
