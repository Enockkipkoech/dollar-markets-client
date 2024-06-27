import React from "react";
import { BodyTitle, InstallBody, InstallBtn, InstallSectionContainer, InstallSectionWrapper } from "./styles";

const InstallSection = () => {
    return (
        <>
            <InstallSectionContainer>
                <InstallSectionWrapper>
                    <InstallBody>
                        <BodyTitle>
                            <h1>Learn, <span>Earn </span>Online</h1>
                            <p>You&apos;re One Step Away from Making <br />your First Dollar with Dollars App</p>

                        </BodyTitle>
                        </InstallBody>
                        <InstallBtn>Install Now</InstallBtn>
                </InstallSectionWrapper>
            </InstallSectionContainer>
        </>
    );
};

export default InstallSection;

