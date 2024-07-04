import React from "react";
import {
  TagName,
  TopTags,
  TraderTagsContainer,
  TrendingTagCard,
} from "@/styles/sapp-styles/traderHeader-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

const tags: string[] = ["Crypto", "Forex", "Signals", "Trade-Offs", "Charts"];

const tagsList = [
  { text: "#Bitcoin" },
  { text: "#PropFirms" },
  { text: "#SolanaEFT" },
  { text: "#SEC" },
];

const TraderTags: React.FC = () => {
  return (
    <TraderTagsContainer>
      {/* <TopTags>
        {tags.map((tag, index) => (
          <TagName key={index}>{tag}</TagName>
        ))}
      </TopTags> */}
      <TrendingTagCard>
        <Box
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <picture>
              <source
                srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.webp"
                type="image/webp"
              />
              <img
                src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.gif"
                alt="🔥"
                width="28"
                height="28"
              />
            </picture>
            <span style={{ fontWeight: 700, fontSize: "20px" }}>Hot</span>
          </Box>
          <Image src="/indicator.svg" height={10} width={20} alt="" />
        </Box>
        <Box
          sx={{
            color: "#575B66",
            padding: "0 12px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {tagsList.map((tag, index) => (
            <Typography
              key={index}
              sx={{
                fontFamily: "DM Sans",
                fontSize: "16px",
                fontWeight: "700",
              }}
            >
              {tag.text}
            </Typography>
          ))}
        </Box>
      </TrendingTagCard>
    </TraderTagsContainer>
  );
};

export default TraderTags;
