import React from "react";
import { CardBtn, CardTitle, IndustryCard, IndustrySectionContainer, IndustryTitle, IndustryWrapper } from "./styles";
import { CardContent } from "@mui/material";
import {useRouter} from "next/router";

const IndustrySection = () => {
    const router = useRouter();
    return (
        <>
            <IndustrySectionContainer>
                <IndustryWrapper>
                    <IndustryTitle>Access Industry Experts on the Dollar App <br />
                    Earning Starts Here!</IndustryTitle>
                    <IndustryCard>
                        <CardContent>
                            <CardTitle>You&apos;re One Step Away from Making <br />your Money With Copy Trading</CardTitle>
                            <br />
                            <CardBtn onClick={() => router.push("https://dollarapp.me/?action=login")} >Start Now</CardBtn>
                        </CardContent>
                    </IndustryCard>
                </IndustryWrapper>
            </IndustrySectionContainer>
        </>
    );
};

export default IndustrySection;