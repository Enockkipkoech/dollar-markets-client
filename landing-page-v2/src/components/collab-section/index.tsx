import React from "react";
import { CollabCard, CollabCard2, CollabSectionContainer, CollabSectionTitle, CollabSectionWrapper, CollabWrapper } from "./styles";
import Image from "next/image";

const CollabSection = () => {
    return (
        <>
            <>
                <CollabSectionContainer>
                <CollabSectionWrapper>
                <CollabSectionTitle>Collaboration with Industry Experts</CollabSectionTitle>
                <CollabWrapper>
                <CollabCard>
                <Image src="/eqam.svg" alt="Collab Image" width={153} height={143}/>
                </CollabCard>
                <CollabCard2>
                <Image src="/ngeni.svg" alt="Collab Image" width={163} height={163}/>
                </CollabCard2>
                </CollabWrapper>
                </CollabSectionWrapper>
                </CollabSectionContainer>
            </>
        </>
    );
};

export default CollabSection;