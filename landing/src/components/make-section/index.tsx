import React from "react";
import {
    MakeArrow,
  MakeBody,
  MakeCard,
  MakeCardText,
  MakeGrid,
  MakeSectionContainer,
  MakeSectionTitle,
  MakeSectionWrapper,
} from "./styles";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import Link from "next/link";

const MakeSection = () => {
  return (
    <>
      <MakeSectionContainer>
        <MakeSectionWrapper>
          <MakeBody>
            <MakeSectionTitle>
              <h1>Earn <span>Dollars</span></h1>
              <p>Join &amp; Learn from the Best</p>
            </MakeSectionTitle>
          </MakeBody>
          <MakeGrid>
            <Link href="https://app.dollarapp.me/workOnline">
            <MakeCard>
              <MakeCardText>
                <h2>
                  Make Money <br />
                  <span>Guides</span>
                </h2>
              </MakeCardText>
              <MakeArrow>
                <ArrowRightAltIcon />
              </MakeArrow>
            </MakeCard>
            </Link>
            <Link href="https://app.dollarapp.me/workOnline">
            <MakeCard>
              <MakeCardText>
                <h2>
                  Meet The<br />
                  <span>Experts</span>
                </h2>
              </MakeCardText>
              <MakeArrow>
                <ArrowRightAltIcon />
              </MakeArrow>
            </MakeCard>
            </Link>
          </MakeGrid>
        </MakeSectionWrapper>
      </MakeSectionContainer>
    </>
  );
};
export default MakeSection;
