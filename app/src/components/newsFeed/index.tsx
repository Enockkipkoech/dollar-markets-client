import React from "react";
import {
  NewsBox,
  NewsCard,
  NewsContainer,
  NewsData,
  NewsLabel,
  NewsSubtitles,
  NewsText,
  NewsTitle,
  NewsWrapper,
} from "@/styles/news-styles";
import Image from "next/image";
import { Box, Skeleton } from "@mui/material";
import { useQuery } from "@apollo/client";
import { GET_LATEST_NEWS } from "@/queries/news";
import Link from "next/link";
import NewsLoader from "./newsLoader";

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
