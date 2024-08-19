import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
import DefaultLayout from "@/components/layouts";
import { Container } from "@/components/mmcCard/CommonCard";
import { BlogsCardContainer } from "@/styles/guides/blogs-styles";
import { CardImg, GuideContainer } from "@/styles/guides/guides-styles";
import {
  Blogscard,
  BlogsImgContainer,
  OnlineWorkContainer,
  OnlineWorkWrapper,
} from "@/styles/OnlineWork-styles";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import {
  CategoryTitle,
  TrendingCard,
} from "@/styles/workOnline/trendingNews-styles";
import withAuth from "@/wraps/withAuth";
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
        "https://www.noradarealestate.com/wp-content/uploads/2023/03/how-to-make-money-from-home.webp",
      icon: "https://www.noradarealestate.com/wp-content/uploads/2021/07/NREI-Logo-12.png",
      category: "Norada",
      time: "July 28, 2024",
      text: "20 Real Ways to Make Money From Home for Free in 2024",
      link: "https://www.noradarealestate.com/blog/how-to-make-money-from-home/",
    },
    {
      bgImage:
        "https://www.adamenfroy.com/wp-content/uploads/12-Best-Niche-Site-Ideas-for-Bloggers-Ultimate-Guide-for-2024.jpg",
      icon: "https://www.adamenfroy.com/wp-content/uploads/Adam-Enfroy-Swoosh-AE-Logo.png",
      category: "Adam Enfroy",
      time: "July 10, 2024",
      text: "12 Best Niche Site Ideas for Bloggers (Ultimate Guide for 2024)",
      link: "https://www.adamenfroy.com/niche-site-ideas",
    },
    {
      bgImage:
        "https://media.cybernews.com/images/featured-big/2024/07/how-to-start-a-book-blog.jpg",
      icon: "https://cdn.flipboard.com/uploads/avatar/910941879be40e427c0edc9b0b193bc7a61e58b6.png",
      category: "Cybernews",
      time: "July 11, 2024",
      text: "Starting a Book Blog: Step-by-Step",
      link: "https://cybernews.com/best-website-builders/how-to-start-a-book-blog/",
    },
    {
      bgImage:
        "https://www.noradarealestate.com/wp-content/uploads/2023/10/secret-websites-to-make-money-2.jpeg",
      icon: "https://www.noradarealestate.com/wp-content/uploads/2021/07/NREI-Logo-12.png",
      category: "Norada",
      time: "August 3, 2024",
      text: "45 Secret Websites to Make Money: 2024 Edition",
      link: "https://www.noradarealestate.com/blog/secret-websites-to-make-money-online/",
    },
    {
      bgImage:
        "https://eep.io/images/yzco4xsimv0y/3J1arYYkmdqwoV3h2tRB6P/f1aebb15964ea8d1da0e8a63573eafae/How_to_make_money_online_graphic_-1.png?w=580&fm=avif&q=60",
      icon: "https://logos-world.net/wp-content/uploads/2023/12/Intuit-Logo-500x281.png",
      category: "MailChimp",
      time: "June 11, 2024",
      text: "25 Proven Side Hustle Ideas",
      link: "https://mailchimp.com/resources/make-money-online/",
    },
    {
      bgImage:
        "https://www.uc.edu/news/articles/2024/07/n21266953/_jcr_content/main/responsive_section/par/textimage_1048406653/image.img.jpeg/1665004436359/220311aesports100.jpeg",
      icon: "https://www.uc.edu/",
      category: "University of Cincinnati",
      time: "August 1, 2024",
      text: "How to Make Money Playing Video Games",
      link: "https://www.uc.edu/news/articles/2024/07/how-to-make-money-playing-video-games-2024-guide.html",
    },
    {
      bgImage:
        "https://influencermarketinghub.com/wp-content/uploads/2024/07/banner_69_1721383976.webp",
      icon: "https://influencermarketinghub.com/wp-content/uploads/2022/02/Logo_IMH.svg",
      category: "Influencer MarketingHub",
      time: "July 18, 2024",
      text: "The Ultimate Guide to YouTube Monetization in 2024",
      link: "https://influencermarketinghub.com/youtube-monetization/",
    },
    {
      bgImage:
        "https://dollarsprout.com/wp-content/uploads/2023/07/real-money-earning-games.jpg",
      icon: "https://dollarsprout.com/wp-content/uploads/2019/03/DS-logo-new-green.svg",
      category: "DollarSprout",
      time: "June 10, 2024",
      text: "Best Apps That Pay Real Money",
      link: "https://dollarsprout.com/real-money-earning-games/",
    },
    {
      bgImage:
        "https://miro.medium.com/v2/resize:fit:720/format:webp/0*YE7YiLb7e8S3MFun",
      icon: "https://cdn-icons-png.flaticon.com/128/5968/5968933.png",
      category: "Medium",
      time: "July 15, 2024",
      text: "How To Make Money Online for Beginners in 2024",
      link: "https://medium.com/@sevensky823/how-to-make-money-online-for-beginners-in-2024-8df9a64a86af",
    },
    {
      bgImage:
        "https://dollarsprout.com/wp-content/uploads/2024/07/make-1000.jpg",
      icon: "https://dollarsprout.com/wp-content/uploads/2019/03/DS-logo-new-green.svg",
      category: "DollarSprout",
      time: "July 24, 2024",
      text: "Ways to Make $1000 Fast",
      link: "https://dollarsprout.com/make-1000-fast/",
    },
    {
      bgImage:
        "https://smartblogger.com/wp-content/uploads/2016/05/make-money-blogging-v2-1.jpg",
      icon: "https://smartblogger.com/wp-content/uploads/2022/10/sb-log-svg-2.svg",
      category: "Smart Blogger",
      time: "June 14, 2024",
      text: "Make Money Blogging",
      link: "https://smartblogger.com/make-money-blogging/",
    },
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
            textAlign: "flex-start",
          }}
        >
          Make Money Blogs
        </Box>
        {/* TODO: slicing the first object of the arry */}
        {blogsData.slice(0, 1).map((blogs, index) => (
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
            textAlign: "flex-start",
          }}
        >
          Most Viewed
        </Box>

        <OnlineWorkWrapper>
          <Container>
            {blogsData.slice(1, 3).map((blogs, index) => (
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
                    padding: "12px 0 0 0",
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
                  {/* <NewsSocials sx={{ marginTop: "5px" }}>
                    <SocialMediaFeed
                      initialLikeCount={1}
                      initialShareCount={2}
                      iconSize={12}
                      fontSize={10}
                      fontFamily="Arial"
                    />
                  </NewsSocials> */}
                </Box>
              </Blogscard>
            ))}
          </Container>
        </OnlineWorkWrapper>

        {blogsData.slice(3).map((blogs, index) => (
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

export default withAuth(Blogs);
