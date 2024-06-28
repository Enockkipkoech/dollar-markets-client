import React from "react";
import { BodyTitle, InstallBody, InstallBtn, InstallSectionContainer, InstallSectionWrapper } from "./styles";
import Link from "next/link";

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
                        <Link href="https://app.dollarapp.me/">
                        <InstallBtn>Install Now</InstallBtn>
                        </Link>
                </InstallSectionWrapper>
            </InstallSectionContainer>
        </>
    );
};

export default InstallSection;

