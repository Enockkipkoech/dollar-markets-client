import DefaultLayout from "@/components/layouts";
import { InviteCard } from "@/styles/guides/events-styles";
import {
  GuideContainer,
  GuidesFlex,
  GuideWrapper,
  MentorsButton
} from "@/styles/guides/guides-styles";
import {
  MasterclassCard,
  MasterClassColumn,
  TopicsCard
} from "@/styles/guides/masterclass-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

const MasterClasses = () => {
  return (
    <DefaultLayout pageTitle="Masterclass">
      <GuideContainer>
        <GuideWrapper>
          <Box
            sx={{
              width: "100%",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: "400",
              textAlign: "flex-start"
            }}
          >
            Masterclasses
          </Box>
          <InviteCard>
            <span className="friendstxt">Invite your friends</span>
            <span className="gifttxt">Get $20 gift box</span>
            <MentorsButton
              sx={{ width: "72px", height: "32px", borderRadius: "5px" }}
            >
              <span className="text">Invite</span>
            </MentorsButton>
          </InviteCard>
          <MasterclassCard>
            <Box sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <Image
                src="/guides/phone.png"
                alt="image"
                width={130}
                height={121}
                style={{ borderRadius: "5px" }}
              />
              <MasterClassColumn>
                <TopicsCard>UX Design</TopicsCard>
                <span className="topic">Master UI/UX Design</span>
                <span className="amount">$99.00</span>
                {/* <span className="rate">4.7 (21)</span> */}
              </MasterClassColumn>
            </Box>
            <GuidesFlex>
              <span className="date">JUL 22, 2024 04:00 PM</span>
              <span className="start">start</span>
            </GuidesFlex>
          </MasterclassCard>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default MasterClasses;
