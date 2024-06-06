import React from "react";
import { useRouter } from "next/router";
import CommonCard, { ContainerWrapper } from "@/components/mmcCard/CommonCard";
import { Communitycard, RowFlex } from "@/styles/feeds-styles";
import { Container, FlexRow } from "@/components/mmcCard/CommonCard";
import { Box, styled } from "@mui/material";
import { CommonCardProps, CommunityCardProps } from "@/components/searchInput";
import DefaultLayout from "@/components/layouts";
import Hackathon from "@/components/feeds/Hackathon";
import { FaAlignJustify } from "react-icons/fa";
import { Bootcamp } from "@/components/feeds/Bootcamp";
import { SINGLE_FEED } from "@/queries/subscription";
import { useQuery } from "@apollo/client";

const CategoryContainer = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

const Wrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  marginTop: "1rem",
  width: "100%",
}));

const CategoryPage = ({ data }) => {
  const router = useRouter();
  const { id } = router.query;

  const {
    data: singleData,
    error,
    loading,
  } = useQuery(SINGLE_FEED, {
    variables: { where: { id } },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  console.log(" categoryId", singleData);

  const renderCategoryContent = (posts) => {
    return posts.map((post) => (
      <CommonCard
        key={post.id}
        backgroundImage={post.backgroundImage}
        mainText={post.title}
        meetupText={post.summary}
        image={post.image}
        attendance={post.attendance}
        attendanceText={post.attendanceText}
        icon={post.icon}
      />
    ));
  };

  return (
    <DefaultLayout>
      <CategoryContainer>
        <Wrapper>
          <RowFlex>
            <span className="heading">{singleData.category.name}</span>
          </RowFlex>
          <ContainerWrapper sx={{ flexWrap: "wrap" }}>
            {renderCategoryContent(singleData.category.posts)}
          </ContainerWrapper>
        </Wrapper>
      </CategoryContainer>
    </DefaultLayout>
  );
};

export default CategoryPage;
