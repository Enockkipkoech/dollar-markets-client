import { Box } from "@mui/material";
import React from "react";

interface CarouselCustomDotsProps {
  itemsCount: number;
  activeIndex: number;
  onDotClick: (index: number) => void;
}

const CarouselCustomDots: React.FC<CarouselCustomDotsProps> = ({ itemsCount, activeIndex, onDotClick }) => {
  return (
    <Box sx={{ display: itemsCount === 1 ? "none" : "flex", justifyContent: "center", mt: 2 }}>
      {Array.from({ length: itemsCount }).map((_, index) => (
        <Box
          className="carousel_customDots__button"
          onClick={() => onDotClick(index)}
          key={index}
          sx={{ cursor: "pointer", mx: 0.5 }}
        >
          <Box
            className={
              activeIndex === index
                ? "carousel_customDots active"
                : "carousel_customDots"
            }
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: activeIndex === index ? "#000" : "#ccc",
            }}
          />
        </Box>
      ))}
    </Box>
  );
};

export default CarouselCustomDots;
