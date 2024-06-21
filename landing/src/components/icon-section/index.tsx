import React from "react";
import {
  IconBox,
  IconCover,
  IconImage,
  IconSectionContainer,
  IconSectionWrapper,
} from "./styles";
import Image from "next/image";

const icons = [
  { src: "/icons/p2p.svg", alt: "icon1", text: "instant P2P" },
  { src: "/icons/pig.svg", alt: "icon2", text: "Save" },
  { src: "/icons/Copy.svg", alt: "icon3", text: "Copy Trading" },
  { src: "/icons/bag.svg", alt: "icon4", text: "Make Money" },
  { src: "/icons/fx.svg", alt: "icon5", text: "FX Data" },
  { src: "/icons/people.svg", alt: "icon6", text: "Communities" },
  { src: "/icons/trends.svg", alt: "icon7", text: "Trends" },
  { src: "/icons/explore.svg", alt: "icon8", text: "Explore" },
];


const IconSection = () => {
  return (
    <IconSectionContainer>
      <IconSectionWrapper>
        {icons.map((icon, index) => (
          <IconCover key={index}>
            <IconBox>
              <IconImage>
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  width={21}
                  height={21}
                />
              </IconImage>
            </IconBox>
            <h1>{icon.text}</h1>
          </IconCover>
        ))}
      </IconSectionWrapper>
    </IconSectionContainer>
  );
};

export default IconSection;