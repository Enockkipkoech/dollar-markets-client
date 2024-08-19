import DefaultLayout from "@/components/layouts";
import { BlogsCardContainer } from "@/styles/guides/blogs-styles";
import { CardImg, GuideContainer } from "@/styles/guides/guides-styles";
import { Box } from "@mui/material";
import React from "react";
import Image from "next/image";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
import {
  OnlineWorkWrapper,
  Blogscard,
  BlogsImgContainer,
} from "@/styles/OnlineWork-styles";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import { Container } from "@/components/mmcCard/CommonCard";
import withAuth from "@/wraps/withAuth";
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
  {
    icon: "https://www.f6s.com/_assets/img/f6s-logo.45780d2.png",
    title: "F6S",
    time: "Jun 25, 2024",
    text: "7 top Youth Empowerment companies and startups in Kenya in June 2024",
    author: "F6S Community",
    link: "https://www.f6s.com/companies/youth-empowerment/kenya/co",
    image:
      "https://images.unsplash.com/40/10294420724_0300cf921d_o.jpg?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHlvdXRoJTIwZW1wb3dlbWVudCUyMHBob3Rvc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    icon: "https://centwarrior.com/wp-content/uploads/2023/10/Cent-Warrior-Logo-06.png",
    title: "CENT WARRIOR",
    time: "",
    text: "How To Become Rich In Kenya In 20 Easy Ways In 2024",
    author: "Alex",
    link: "https://centwarrior.com/how-to-become-rich-in-kenya/",
    image:
      "https://centwarrior.com/wp-content/uploads/2023/01/how-to-become-rich-in-Kenya.jpg",
  },
  {
    icon: "https://static-redesign.cnbcfm.com/dist/4aa16a5a247997e68dcd.svg",
    title: "CNBC",
    time: "Mar 19 2024",
    text: "This 38-year-old makes $160,000 per month in passive income—after losing his job: ‘I work only 5 hours a week now",
    author: "Graham Cochrane",
    link: "https://www.cnbc.com/2022/04/05/this-38-year-old-makes-160000-per-month-in-passive-income-and-only-works-5-hours-a-week-now.html",
    image:
      "https://image.cnbcfm.com/api/v1/image/107040574-1648836117025-GrahamSteps.jpg?v=1672584604&w=740&h=416&ffmt=webp&vtcrop=y",
  },
  {
    icon: "https://static-redesign.cnbcfm.com/dist/4aa16a5a247997e68dcd.svg",
    title: "CNBC",
    time: "Jun 10 2024",
    text: "35-year-old making $11,400 a week in passive income: The 3 questions I asked myself before quitting my day job",
    author: "Megan Sauer",
    link: "https://www.cnbc.com/2024/06/10/passive-income-expert-questions-i-asked-before-quitting-my-day-job.html",
    image:
      "https://image.cnbcfm.com/api/v1/image/107426587-1718038847046-ryan_replacement.jpg?v=1718045963&w=740&h=416&ffmt=webp&vtcrop=y",
  },
  {
    icon: "https://static-redesign.cnbcfm.com/dist/4aa16a5a247997e68dcd.svg",
    title: "CNBC",
    time: "May 9 2024",
    text: "29-year-old’s side hustle made $114,000 a year, so he quit his full-time job: I’m more successful and I work less",
    author: "Megan Sauer",
    link: "https://www.cnbc.com/2024/05/09/carter-osborne-how-i-built-my-side-hustle-to-quit-my-full-time-job.html",
    image:
      "https://image.cnbcfm.com/api/v1/image/107412831-1715271075664-carter_osborne_.jpg?v=1715281784&w=740&h=416&ffmt=webp&vtcrop=y",
  },
  {
    icon: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    title: "TUKO",
    time: "June 07, 2024",
    text: "10 online jobs in Kenya that pay through M-Pesa in 2024",
    author: "Grace Waruguru",
    link: "https://www.tuko.co.ke/262236-online-jobs-kenya-pay-m-pesa.html",
    image:
      "https://netstorage-tuko.akamaized.net/images/72842baf52abd324.png?imwidth=720",
  },
  {
    icon: "https://sledge.co.ke/uploads/logo/logo_662151932a08b4-62054425.png",
    title: "Sledge",
    time: "Nov 28, 2023",
    text: "10 ways to make money in kenya (Tried, Tested and Approved 2024)",
    author: "Joseph Richard",
    link: "https://www.sledge.co.ke/make-money-online-in-kenya",
    image:
      "https://sledge.co.ke/uploads/images/202301/image_750x_63c135c65cc72.jpg",
  },
  {
    icon: "https://centwarrior.com/wp-content/uploads/2023/10/Cent-Warrior-Logo-06.png",
    title: "CENT WARRIOR",
    time: "",
    text: "How to Make 10k in 3 Months (16 Foolproof Ideas!)",
    author: "",
    link: "https://centwarrior.com/how-to-make-10k-in-3-months/",
    image:
      "https://centwarrior.com/wp-content/uploads/2024/01/how-to-make-10k-in-3-months.jpg",
  },
  {
    icon: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg",
    title: "Tuko",
    time: "November 15, 2023",
    text: "Kenyan Man Becomes Millionaire after Investing KSh 300 in Bitcoin",
    author: "Japhet Ruto",
    link: "https://www.tuko.co.ke/business-economy/528045-kenyan-man-millionaire-investing-k-sh-300-bitcoin/",
    image:
      "https://netstorage-tuko.akamaized.net/images/c8d154abe3ab27bf.jpg?imwidth=720",
  },
];

const NewsTrends = () => {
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
          News
        </Box>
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
                {blogs.title} {blogs.time}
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
        {newsData.slice(1, 2).map((blogs, index) => (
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
                {blogs.title} {blogs.time}
              </span>
            </CategoryTitle>
            <CardImg>
              <Image
                src={blogs.image}
                alt="blogs img"
                width={337}
                height={100}
              />
            </CardImg>
            <span className="desc">{blogs.text}</span>
          </BlogsCardContainer>
        ))}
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
            {newsData.slice(2, 5).map((blogs, index) => (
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
                      style={{ borderRadius: "50%" }}
                    />
                    <Box>
                      <span className="title">
                        {blogs.text.slice(0, 10) +
                          (blogs.text.length > 10 ? "..." : "")}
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

        {newsData.slice(5, 6).map((blogs, index) => (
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
                {blogs.title} {blogs.time}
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
        {newsData.slice(6).map((blogs, index) => (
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
                {blogs.title} {blogs.time}
              </span>
            </CategoryTitle>
            <CardImg>
              <Image
                src={blogs.image}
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

export default withAuth(NewsTrends);
