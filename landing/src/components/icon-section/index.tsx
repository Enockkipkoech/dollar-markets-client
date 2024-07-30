import React from "react";
import {
  IconBox,
  IconCover,
  IconImage,
  IconSectionContainer,
  IconSectionWrapper,
  WBox,
} from "./styles";
import Image from "next/image";

const icons = [
  { src: "/icons/p2p.svg", alt: "icon1", text: "Buy or Sell Crypto" },
  { src: "/icons/wallet.svg", alt: "icon2", text: "Live FX Data" },
  { src: "/icons/Copy.svg", alt: "icon3", text: "Instant Money" },
  { src: "/icons/bag.svg", alt: "icon4", text: "Crypto Wallet" },
  { src: "/icons/fx.svg", alt: "icon5", text: "Bulk OTC" },
  { src: "/icons/people.svg", alt: "icon6", text: "Save in Dollars" },
];

const IconSection = () => {
  return (
    <IconSectionContainer>
      <IconSectionWrapper>
        {icons.map((icon, index) => (
          <WBox key={index}>
            <IconCover>
              <IconBox>
                <IconImage>
                  <Image src={icon.src} alt={icon.alt} width={21} height={21} />
                </IconImage>
              </IconBox>
              <h1>{icon.text}</h1>
            </IconCover>
          </WBox>
        ))}
      </IconSectionWrapper>
    </IconSectionContainer>
  );
};

export default IconSection;
