import {
  Blogscard,
  BlogsImgContainer,
  OnlineWorkContainer,
  OnlineWorkWrapper
} from "@/styles/OnlineWork-styles";
import React from "react";
import { Container } from "../mmcCard/CommonCard";
import { Box } from "@mui/material";
import Image from "next/image";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import SocialMediaFeed from "../feedCard/socialMediaFeed";
import { useRouter } from "next/router";

interface BlogsItem {
  icon: string;
  category: string;
  time: string;
  text: string;
  bgImage: string;
  link: string;
}

export const newsData: BlogsItem[] = [
  {
    bgImage:
      "https://pilbox.themuse.com/image.png?filter=antialias&h=350&opt=1&pos=top-left&prog=1&q=keep&url=https%3A%2F%2Fcms-assets.themuse.com%2Fmedia%2Flead%2Fhow-to-make-a-budget.png&w=700",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG4DLP6jNEHvaRdywuqoWPpuaRfCGBYUlUYQ&s",
    category: "The Muse",
    time: "5/31/2024",
    text: "How to Make a Budget in 7 Steps (Plus, a Spreadsheet For You)",
    link: "https://www.themuse.com/advice/start-your-budget-now"
  },
  {
    bgImage:
      "https://i2.wp.com/financialsamurai.com/wp-content/uploads/2016/03/rich-chinese-money-350x233.jpg?fit=1456,9999",
    icon: "https://i2.wp.com/financialsamurai.com/wp-content/uploads/2020/07/cropped-financial-samurai-banner-2020.png?fit=1456,9999",
    category: "Financial Samurai",
    time: "06/05/2024",
    text: "When Do You Finally Feel Rich? It’s Not Always About The Money",
    link: "https://www.financialsamurai.com/when-do-you-finally-feel-rich/"
  },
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

const MoneyBlogs = () => {
  const router = useRouter();
  return (
    <OnlineWorkContainer sx={{ marginTop: "15px" }}>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <span className="heading">Make Money Blogs</span>
        <span
          className="seemore"
          style={{ minWidth: "60px", cursor: "pointer" }}
          onClick={() => router.push("/workOnline/Blogs")}
        >
          See more
        </span>
      </Box>
      <OnlineWorkWrapper>
        <Container>
          {newsData.map((blogs, index) => (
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
                  />
                  <Box>
                    <span className="title">
                      {blogs.category.slice(0, 10) +
                        (blogs.category.length > 10 ? "..." : "")}
                      &#8226;
                      {blogs.time} · {blogs.time}
                    </span>
                  </Box>
                </CategoryTitle>
                <span className="text">
                  {" "}
                  {blogs.text.slice(0, 30) +
                    (blogs.text.length > 30 ? "..." : "")}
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
    </OnlineWorkContainer>
  );
};

export default MoneyBlogs;
