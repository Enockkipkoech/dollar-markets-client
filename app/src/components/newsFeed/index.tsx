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
import {
  Box,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { useQuery } from "@apollo/client";
import { GET_LATEST_NEWS } from "@/queries/news";
import Link from "next/link";
import NewsLoader from "./newsLoader";
import { BlogsCardContainer } from "@/styles/guides/blogs-styles";
import { CardImg } from "@/styles/guides/guides-styles";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import GiftCard from "../growMoney/giftCardComponent";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Countries from "../Countries";
interface NewsProps {
  category: string;
  text: string;
  bgImage: string;
  link: string;
}
const newsData: NewsProps[] = [
  {
    bgImage:
      "https://miro.medium.com/v2/resize:fit:640/format:webp/1*UFcfQ68aAIDlBJJxWG_7KA.png",
    category: "Dollars App",
    text: "How to Farm Airdrops: An Essential Guide",
    link: "https://medium.com/@dollars_App/why-you-should-invite-friends-to-dollarsapp-earn-together-grow-together-06557230761a"
  },
  {
    bgImage: "https://miro.medium.com/v2/resize:fit:720/format:webp/0*DCMxMhGZvMFbsZEq",
    category: "Dollars App",
    text: "The Advantages of Using IP2P Transactions in Dollars App",
    link: "https://medium.com/@dollars_App/the-advantages-of-using-ip2p-transactions-in-dollars-app-479fd13bf3be"
  },
  {
    bgImage: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*pJWBlRBXXwcLGSsiowBfhQ.jpeg",
    category: "Dollars App",
    text: "The Benefits of Copy Trading in Dollars App.",
    link: "https://medium.com/@dollars_App/the-benefits-of-copy-trading-in-dollars-app-0cd2070b74ea"
  },
  {
    bgImage: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*oMUc8kTA4R2hU25gg03ZVQ.jpeg",
    category: "Dollars App",
    text: "Why Using Cryptocurrency is Better Than Traditional Banking",
    link: "https://medium.com/@dollars_App/why-using-cryptocurrency-is-better-than-traditional-banking-78f376218fcb"
  }
  
];
const products = [
  {
    token: "Liquidswap",
    date: "Coming Soon",
    imageSrc: "https://airdrops.io/wp-content/uploads/2022/08/Pontem-logo.jpg",
    icon: ["/explore/eth.png", "/explore/binance.png", "/explore/ton.svg"],
    link: "https://claim.liquidswap.com/"
  },
  {
    token: "Hamster Kombat",
    date: "Coming Soon",
    imageSrc:
      "https://cdn4.cdn-telegram.org/file/CMRTtjgPGcsQK4MNAPE9H9cvMdLCTkaRDyBA7qYf9z0Rs4L12kvfIkzK1GyqC8zZd-_fW4r_0ACl6IO_GsGoPBC59yUzkEK_jALBD149ZaY-00xVk5TWCzRRdVmBilR1jD27R4FnOdpL5tK9KS6Mh3CfyF8hZsmb1_fXeTkp8Oe6vfQQLFLd8aUbsru_CyJ-l7j_X8xGvNZ_26ZcPYJYSDnK0zPSBUUW2M-V0Nk6g1_GSqouY-ZDJ32vPOFfil09IbaC4ttdlRwix43k7K_SRHSt8bFfcU1t4IWjSa8Q7qdiR8_whrZ6dwVScQ2gYvXxeFvwB6dMK4lqXqszMZrQbw.jpg",
    icon: ["/explore/eth.png", "/explore/binance.png", "/explore/ton.svg"],
    link: "https://stormgain.com/blog/hamster-kombat-coin-price-prediction#:~:text=Data%20from%20Bybit's%20pre%2Dmarket,of%20HMSTR%20tokens%20remains%20unknown."
  },
  {
    token: "Pixelverse",
    date: "Launched",
    imageSrc:
      "https://cdn.prod.website-files.com/65ddc95690adaad78f8add57/65e0a2093a737eb60f509231_Group%204.webp",
    icon: ["/explore/eth.png", "/explore/binance.png", "/explore/ton.svg"],
    link: "https://airdrops.io/pixelverse/"
  }
];
const NewsFeed = () => {
  const { data, refetch, loading, error } = useQuery(GET_LATEST_NEWS);

  return (
    <NewsContainer>
      <NewsWrapper>
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontSize: "2rem",
            fontWeight: "600",
            marginTop: "2rem"
          }}
        >
          Get{" "}
          <span
            style={{
              color: "#D6FC3E"
            }}
          >
            Rewarded
          </span>{" "}
          for using Dollars App
        </Typography>
        <Typography sx={{ fontFamily: "DM Sans" }}>
          Enjoy instant rewards through airdrops, increase your balance with
          sign-up bonuses, and multiply your earnings by inviting friends– earn
          bonuses when they join and start copy trading.
        </Typography>
        <Box
          sx={{
            background: "#212126",
            borderRadius: "10px",
            padding: "30px 20px",
            display: "flex",
            gap: "3rem",
            // justifyContent: "space-between",
            alignItems: "center",
            marginTop: "1.5rem"
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontSize: "1rem",
              fontWeight: "600"
              // width: "max-content"
            }}
          >
            <span
              style={{
                color: "#D6FC3E"
              }}
            >
              Airdrops
            </span>
            <br /> Sign Up bonuses <br />& More
          </Typography>
          <Box>
            {/* <Image src="/explore/gift.svg" height={101} width={67} alt="" /> */}
            <img src="/explore/gift.svg" alt="gift" />
          </Box>
        </Box>
        {newsData.slice(0, 1).map((blogs, index) => (
          <BlogsCardContainer
            key={index}
            onClick={() => {
              window.open(blogs.link, "_blank", "noopener,noreferrer");
            }}
          >
            {/* <CardImg>
              <Image
                src={blogs.image}
                alt="blogs img"
                width={337}
                height={100}
              />
            </CardImg> */}
            <span className="desc">{blogs.text}</span>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                color: "#575B66",
                gap: "10px"
              }}
            >
              <span className="author">By Dollars App Team · 23h</span>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#212126",
                  padding: "3px 8px",
                  borderRadius: "43px",
                  fontFamily: "DM Sans",
                  fontSize: "12px",
                  fontWeight: 400
                }}
              >
                Article
              </Box>
            </Box>
          </BlogsCardContainer>
        ))}
        <JoinCardContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              flexDirection: "column",
              gap: "5px",
              backgroundImage: "url(/umbrella.svg)"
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
                {/* <AccessTimeIcon sx={{ width: "13px", heigth: "13px" }} /> */}
                Coming Soon
              </span>
            </Box>
          </Box>
          <Image src="/umbrella.png" alt="umbrella" width={100} height={116} />
        </JoinCardContainer>
        <h4>Upcoming Token Listings</h4>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 360 }} aria-label="product table">
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    borderBottom: "none",
                    color: "#575B66",
                    fontSize: "10px",
                    fontFamily: "DM Sans",
                    fontWeight: "400",
                    padding: "0 18px"
                  }}
                >
                  Token
                </TableCell>
                <TableCell
                  sx={{
                    borderBottom: "none",
                    color: "#575B66",
                    fontSize: "10px",
                    fontFamily: "DM Sans",
                    fontWeight: "400",
                    padding: "8px"
                  }}
                >
                  Launch Date
                </TableCell>
                <TableCell
                  sx={{
                    borderBottom: "none",
                    color: "#575B66",
                    fontSize: "10px",
                    fontFamily: "DM Sans",
                    fontWeight: "400",
                    padding: "8px"
                  }}
                >
                  Purchase Methods
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={index}>
                  <TableCell
                    sx={{
                      borderBottom: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "0 18px"
                    }}
                  >
                    <Image
                      src={product.imageSrc}
                      alt={product.token}
                      width={21}
                      height={21}
                      objectFit="contain"
                      style={{ borderRadius: "50%" }}
                    />
                    <Typography
                      sx={{
                        color: "#FFFFFF",
                        fontSize: "12px",
                        fontFamily: "DM Sans",
                        fontWeight: "500"
                      }}
                    >
                      {product.token}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ borderBottom: "none", padding: "8px" }}>
                    <Typography
                      sx={{
                        color: "#575B66",
                        fontSize: "12px",
                        fontFamily: "DM Sans",
                        fontWeight: "500"
                      }}
                    >
                      {product.date}
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      borderBottom: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px"
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "47px",
                        height: "21px"
                      }}
                    >
                      {product.icon.map((iconSrc, idx) => (
                        <Image
                          key={idx}
                          src={iconSrc}
                          alt={`icon-${idx}`}
                          width={21}
                          height={21}
                          objectFit="contain"
                          style={{
                            borderRadius: "50%",
                            position: "absolute",
                            left: `${idx * 10}px`
                          }}
                        />
                      ))}
                    </Box>
                    <Link href={product.link} target="_blank">
                      <Typography
                        sx={{
                          color: "#575B66",
                          fontSize: "10px",
                          fontFamily: "DM Sans",
                          fontWeight: "400",
                          textDecoration: "underline"
                        }}
                      >
                        Explore
                      </Typography>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box>
          <GiftCard
            title="Invite Your Friends"
            subtitle="Get 10% in sign up bonuses when your referrals start copy trading"
            buttonText="Invite"
            imageUrl="/Prize.svg"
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
                gap: "10px",
                marginTop:"10px"
              }}
            >
              {/* <span className="partner">
                Coming Soon
              </span> */}
              <span className="event">Coming Soon</span>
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
              {/* <Image
                src={news.icon}
                height={15}
                width={15}
                alt="moreIcon"
                style={{ borderRadius: "50%" }}
              /> */}
              <span className="author">
                {news.category} 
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
        {/* {loading && <NewsLoader />}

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
        ))} */}

        <Countries/>
      </NewsWrapper>
    </NewsContainer>
  );
};

export default NewsFeed;
