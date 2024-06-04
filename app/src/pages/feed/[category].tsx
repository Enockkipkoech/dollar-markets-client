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

const CategoryContainer = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
}));

const Wrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  marginTop: "1rem",
  width: "100%"
}));

const CategoryPage = ({ data }) => {
  const router = useRouter();
  const { category } = router.query;

  const filteredData = data.filter((item: any) => item.category === category);

  const renderCategoryContent = (category: any, data: any) => {
    switch (category) {
      case "Software Dev":
      case "Bootcamps":
        return <Hackathon data={data} />;
      // case "Software Dev":
      // case "Bootcamps":
      //   return (
      //     <div>
      //       <div>search</div>
      //       {data.map((item: CommonCardProps, index: number) => (
      //         <CommonCard
      //           key={index}
      //           backgroundImage={item.backgroundImage}
      //           mainText={item.mainText}
      //           meetupText={item.meetupText}
      //           image={item.image}
      //           attendance={item.attendance}
      //           attendanceText={item.attendanceText}
      //           icon={item.icon}
      //         />
      //       ))}
      //     </div>
      // );

      case "Digital Marketing":
        return <Hackathon data={data} />;

      case "Communities":
        return data.map((item: CommunityCardProps, index: number) => (
          <Communitycard background={item.backgroundImage} key={index}>
            <span className="sub-text">{item.subscribers}K+</span>
            <span className="writers-text">{item.writers}</span>
            <FlexRow>
              <img
                src={item.icon}
                alt="img"
                style={{ width: "11px", height: "10px" }}
              />
              <span className="writers-text">{item.members}</span>
            </FlexRow>
          </Communitycard>
        ));
      default:
        return null;
    }
  };

  return (
    <DefaultLayout>
      <CategoryContainer>
        <Wrapper>
          <RowFlex>
            <span className="heading">{category}</span>
          </RowFlex>
          <ContainerWrapper sx={{ flexWrap: "wrap" }}>
            {renderCategoryContent(category, filteredData)}
          </ContainerWrapper>
        </Wrapper>
      </CategoryContainer>
    </DefaultLayout>
  );
};

// This function gets called at build time on server-side.
export async function getStaticPaths() {
  const paths = [
    "Software Dev",
    "Digital Marketing",
    "Bootcamps",
    "Communities"
  ].map((category) => ({
    params: { category }
  }));

  return { paths, fallback: false };
}

// This function gets called at build time on server-side.
export async function getStaticProps() {
  const data = [
    {
      id: 1,
      name: "Web Development",
      category: "Software Dev",
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      id: 2,
      name: "Web Development",
      category: "Software Dev",
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      id: 3,
      name: "Web Development",
      category: "Software Dev",
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      id: 4,
      name: "Web Development",
      category: "Software Dev",
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      id: 5,
      name: "Bootcamps",
      category: "Bootcamps",
      backgroundImage: "/cod.png",
      mainText: "GDE Flutter",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      id: 6,
      name: "Bootcamps",
      category: "Bootcamps",
      backgroundImage: "/bry.png",
      mainText: "Binance P2P",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      id: 7,
      name: "Bootcamps",
      category: "Bootcamps",
      backgroundImage: "/cod.png",
      mainText: "GDE Flutter",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      id: 8,
      name: "Bootcamps",
      category: "Bootcamps",
      backgroundImage: "/bry.png",
      mainText: "Binance P2P",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      id: 9,
      name: "Communities",
      category: "Communities",
      backgroundImage: "#E0533D",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members"
    },
    {
      id: 10,
      name: "Communities",
      category: "Communities",
      backgroundImage: "#377CC8",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members"
    },
    {
      id: 11,
      name: "Communities",
      category: "Communities",
      backgroundImage: "#E0533D",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members"
    },
    {
      id: 12,
      name: "Communities",
      category: "Communities",
      backgroundImage: "#377CC8",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members"
    }
  ];

  return { props: { data } };
}

export default CategoryPage;
