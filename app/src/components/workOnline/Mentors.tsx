import {
  BlogsImgContainer,
  OnlineWorkContainer,
  OnlineWorkWrapper,
  WorkGuidesCard
} from "@/styles/OnlineWork-styles";
import { Box, Rating } from "@mui/material";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { Container } from "../mmcCard/CommonCard";
import Image from "next/image";
import { GuidesButton } from "@/styles/guides/guides-styles";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface mentorsdata {
  name: string;
  designation: string;
  rating: number;
  reviews: number;
  image: string;
}
export const mentorsData = [

  {
    name: "David Monte",
    designation: "Software Engineer",
    rating: 4,
    reviews: 16,
    image: "/guides.png"
  },

  {
    id: 3,
    name: "Antonio Omambia",
    designation: "Business Development",
    rating: 4.5,
    reviews: 16,
    image: "/guides.png"
  },
  {
    name: "Augastine Ndeti",
    designation: "Data scientist",
    rating: 4.5,
    reviews: 16,
    image: "/guides.png"
  },
];
const Mentors = () => {
  const [value, setValue] = React.useState<number | null>(2);
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const nextSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === mentorsData.length - 1 ? 0 : prevSlide + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === 0 ? mentorsData.length - 1 : prevSlide - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, []);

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
        <span className="heading">Speak To Experts</span>
        <span
          className="seemore"
          style={{ minWidth: "60px", cursor: "pointer" }}
          onClick={() => router.push("/workOnline/Mentors")}
        >
          See more
        </span>
      </Box>
      <OnlineWorkWrapper>
        <Container>
          {mentorsData.map((mentors, index) => (
            <WorkGuidesCard key={index} sx={{ minWidth: "220px" }}>
              <BlogsImgContainer bgImage={mentors.image} />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  padding: "12px 5px 7px 10px"
                }}
              >
                <span className="title">{mentors.name}</span>

                <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span className="text">{mentors.designation}</span>
                  <Rating
                    name="simple-controlled"
                    value={mentors.rating}
                    size="small"
                  />
                  <span className="text">({mentors.reviews})</span>
                </Box>

                <GuidesButton sx={{ marginTop: "7px" }}>
                  <Box
                    className="text"
                    onClick={() => {
                      router.push("/workOnline/singleGuide");
                    }}
                  >
                    Book
                  </Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </Box>
            </WorkGuidesCard>
          ))}
          {/* <WorkGuidesCard sx={{ minWidth: "220px" }}>
            <BlogsImgContainer bgImage="guides.png/" />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                padding: "12px 5px 7px 10px",
                width: "100%"
              }}
            >
              <span className="title">Mumbu Avery</span>

              <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <span className="text">Fashion Design</span>
                <Rating
                  name="simple-controlled"
                  value={value}
                  size="small"
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                />
                <span className="text">(16)</span>
              </Box>

              <GuidesButton sx={{ marginTop: "7px" }}>
                <Box
                  className="text"
                  onClick={() => {
                    router.push("/workOnline/singleGuide");
                  }}
                >
                  Book
                </Box>
                <Image
                  src="/guides/Arrowupright.svg"
                  alt="buttton txt"
                  width={14}
                  height={14}
                />
              </GuidesButton>
            </Box>
          </WorkGuidesCard> */}
        </Container>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 10px 15px 10px",
            width: "100%"
          }}
        >
          <Box sx={{ display: "flex", gap: "10px" }}>
            <Box
              sx={{
                borderRadius: "50%",
                padding: "1px 4px",
                background: "grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                width: 32,
                height: 32
              }}
              onClick={prevSlide}
            >
              <ChevronLeftIcon sx={{ height: "20px", width: "20px" }} />
            </Box>
            <Box
              sx={{
                borderRadius: "50%",
                padding: "1px 4px",
                background: "grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                width: 32,
                height: 32
              }}
              onClick={nextSlide}
            >
              <ChevronRightIcon sx={{ height: "20px", width: "20px" }} />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px"
            }}
          >
            {mentorsData.map((_, index) => (
              <Box
                key={index}
                sx={{
                  borderRadius: index === currentSlide ? "15px" : "50%",
                  background: "grey",
                  height: "7px",
                  width: index === currentSlide ? "30px" : "7px",
                  transition: "width 0.6s"
                }}
              ></Box>
            ))}
          </Box>
        </Box>
      </OnlineWorkWrapper>
    </OnlineWorkContainer>
  );
};

export default Mentors;
