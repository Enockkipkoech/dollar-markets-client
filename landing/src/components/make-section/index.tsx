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

const MakeSection = () => {
  return (
    <>
      <MakeSectionContainer>
        <MakeSectionWrapper>
          <MakeBody>
            <MakeSectionTitle>
              <h1>Make <span>Money</span></h1>
              <p>Join &amp; Learn from the Best</p>
            </MakeSectionTitle>
          </MakeBody>
          <MakeGrid>
            <MakeCard>
              <MakeCardText>
                <h2>
                  Make Card <br />
                  <span>Guides</span>
                </h2>
              </MakeCardText>
              <MakeArrow>
                <ArrowRightAltIcon />
              </MakeArrow>
            </MakeCard>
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
          </MakeGrid>
        </MakeSectionWrapper>
      </MakeSectionContainer>
    </>
  );
};
export default MakeSection;
