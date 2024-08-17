import DefaultLayout from "@/components/layouts";
import { LandingCardContainer } from "@/styles/landing-styles";
import withAuth from "@/wraps/withAuth";
import { Box, Button, Typography, styled } from "@mui/material";
import { useRouter } from "next/router";
import React from "react";

function Articles() {
  const CategoryTitle = styled(Typography)({
    fontSize: "23px",
    fontWeight: "500",
    color: "#0063F5",
    marginBottom: "20px",
    lineHeight: "30px",
  });
  const ArticleTextTitle = styled(Typography)({
    fontSize: "16px",
    fontWeight: "500",
    color: "#415156",
    lineHeight: "20px",
  });
  const ArticleDescription = styled(Typography)({
    fontSize: "10px",
    fontWeight: "400",
    color: "#000",
    lineHeight: "20px",
  });
  const ArticleCategoryDescription = styled(Typography)({
    fontSize: "12px",
    fontWeight: "400",
    color: "#393939",
    lineHeight: "20px",
  });

  const articles_data = [
    {
      title: "Unleash your inner creative NINJA",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
      category: "Copy trading",
      link: "/articles/copy-trading",
    },
    {
      title: "Unleash your inner creative NINJA",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
      category: "Save and earn",
      link: "/articles/copy-trading",
    },
    {
      title: "Unleash your inner creative NINJA",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
      category: "Otc exchange",
      link: "/articles/copy-trading",
    },
    {
      title: "Unleash your inner creative NINJA",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
      category: "Stocks Trading",
      link: "/articles/copy-trading",
    },
    {
      title: "Unleash your inner creative NINJA",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
      category: "Copy trading",
      link: "/articles/copy-trading",
    },
    {
      title: "Unleash your inner creative NINJA",
      description:
        "Mimic our pro expert traders, earn with Dollar App... Easy follow, smart trades.",
      image: "/landing/image.png",
      category: "Copy trading",
      link: "/articles/copy-trading",
    },
  ];

  const router = useRouter();
  return (
    <>
      <DefaultLayout pageTitle="Articles">
        <Box sx={{ width: "90%", m: "auto" }}>
          <Box sx={{ width: "100%" }}>
            <br />
            <CategoryTitle>Unleash your inner creative NINJA</CategoryTitle>
            <ArticleCategoryDescription>
              Learn and earn through Dollar App comprehensive content creation
              guides!
            </ArticleCategoryDescription>
          </Box>
          {articles_data.map((article, index) => {
            return (
              <LandingCardContainer key={index} sx={{ mb: 6 }}>
                <img src={article.image} alt="profile" />
                <Box
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    justifyContent: "start",
                    alignItems: "start",
                    height: "100%",
                  }}
                >
                  <ArticleTextTitle>{article.category}</ArticleTextTitle>
                  <ArticleDescription>{article.description}</ArticleDescription>
                  <Button
                    sx={{
                      padding: "5px 10px",
                      fontSize: "12px",
                      fontWeight: "400",
                      background: "#0063F5",
                      color: "#fff",
                      textTransform: "none",

                      ":hover": { background: "#0063F5" },
                    }}
                    onClick={() => router.push("/Content/Read/explore")}
                  >
                    View More
                  </Button>
                </Box>
              </LandingCardContainer>
            );
          })}
        </Box>
      </DefaultLayout>
    </>
  );
}

export default withAuth(Articles);
