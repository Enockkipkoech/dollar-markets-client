import GiftCard from "@/components/growMoney/giftCardComponent";
import DefaultLayout from "@/components/layouts";
import { InviteCard } from "@/styles/guides/events-styles";
import {
  GuideContainer,
  GuidesFlex,
  GuideWrapper,
  MentorsButton,
} from "@/styles/guides/guides-styles";
import {
  MasterclassCard,
  MasterClassColumn,
  TopicsCard,
} from "@/styles/guides/masterclass-styles";
import withAuth from "@/wraps/withAuth";
import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

const MasterClasses = () => {
  const masterCalssData = [
    {
      image:
        "https://cdn01.alison-static.net/courses/3572/alison_courseware_intro_3572.jpg",
      title: "Cryptocurrency Masterclass",
      amount: "Free",
      topic: "Blockchain",
      date: "1.5-3 Hours of Learning",
      link: "https://alison.com/course/a-cryptocurrency-masterclass",
    },
    {
      image:
        "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      title: "WordPress Masterclass",
      amount: "Free",
      topic: "Wordpress",
      date: "4-5 Hours of Learning",
      link: "https://alison.com/course/wordpress-masterclass-create-your-website-for-free-with-no-coding-skills#l-main-pub",
    },
    {
      image:
        "https://cdn01.alison-static.net/courses/4981/alison_courseware_intro_4981.jpg",
      title: "Make Money Online",
      amount: "Free",
      topic: "Make Money",
      date: "1.5-3 Hours of Learning",
      link: "https://alison.com/course/how-to-make-money-online-reselling-free-items",
    },
    {
      image:
        "https://cdn.pixabay.com/photo/2024/02/17/13/21/candy-town-8579300_1280.jpg",
      title: "Digital Marketing",
      amount: "Free",
      topic: "Digital Marketing",
      date: "2.0 Hours of Learning",
      link: "https://www.mygreatlearning.com/academy/learn-for-free/courses/introduction-to-digital-marketing",
    },
    {
      image:
        "https://www.simplilearn.com/ice9/app/Digital-Marketing-Certified-Associate_360X194.jpg",
      title: "Digital Marketing Course",
      amount: "Free",
      topic: "Digital Marketing",
      date: "2 Hours of Learning",
      link: "https://www.simplilearn.com/free-digital-marketing-basics-course-skillup",
    },
    {
      image:
        "https://cdn01.alison-static.net/courses/5739/alison_courseware_intro_5739.jpg",
      title: "Virtual Assistant",
      amount: "Free",
      topic: "Virtual Assistant",
      date: "1.5-3 Hours of Learning",
      link: "https://alison.com/course/working-as-a-virtual-assistant",
    },
  ];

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
              textAlign: "flex-start",
            }}
          >
            Masterclasses
          </Box>
          {masterCalssData.slice(0, 1).map((item, index) => (
            <MasterclassCard key={index}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <Image
                  src={item.image}
                  alt="image"
                  width={130}
                  height={121}
                  style={{ borderRadius: "5px" }}
                />
                <MasterClassColumn>
                  <TopicsCard>{item.topic}</TopicsCard>
                  <span className="topic">{item.title}</span>
                  <span className="amount">{item.amount}</span>
                  {/* <span className="rate">4.7 (21)</span> */}
                </MasterClassColumn>
              </Box>
              <GuidesFlex>
                <span className="date">{item.date}</span>
                <a href={item.link} target="_blank" rel="noreferrer">
                  <span className="start">start</span>
                </a>
              </GuidesFlex>
            </MasterclassCard>
          ))}
          <Box>
            <GiftCard
              title="Invite Your Friends"
              subtitle="Get 10% in sign up bonuses on your referrals"
              buttonText="Invite"
              imageUrl="/Prize.svg"
              imageAlt="Prize Image"
            />
          </Box>
          {masterCalssData.slice(1).map((item, index) => (
            <MasterclassCard key={index}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <Image
                  src={item.image}
                  alt="image"
                  width={130}
                  height={121}
                  style={{ borderRadius: "5px" }}
                />
                <MasterClassColumn>
                  <TopicsCard>{item.topic}</TopicsCard>
                  <span className="topic">{item.title}</span>
                  <span className="amount">{item.amount}</span>
                  {/* <span className="rate">4.7 (21)</span> */}
                </MasterClassColumn>
              </Box>
              <GuidesFlex>
                <span className="date">{item.date}</span>
                <a href={item.link} target="_blank" rel="noreferrer">
                  <span
                    className="start"
                    onClick={() => {
                      window.open(item.link, "_blank", "noopener,noreferrer");
                    }}
                  >
                    start
                  </span>
                </a>
              </GuidesFlex>
            </MasterclassCard>
          ))}
          {/* <MasterclassCard>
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
              </MasterClassColumn>
            </Box>
            <GuidesFlex>
              <span className="date">JUL 22, 2024 04:00 PM</span>
              <span className="start">start</span>
            </GuidesFlex>
          </MasterclassCard> */}
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default withAuth(MasterClasses);
