import DefaultLayout from "@/components/layouts";
import {
  CardImg,
  GuideCardContainer,
  GuideContainer,
  GuideImageContainer,
  GuidesButton,
  GuidesCard,
  GuidesColumn,
  GuidesContentContainer,
  GuidesFlex,
  GuidesSButton,
  GuidesSingleCard,
  GuideWrapper
} from "@/styles/guides/guides-styles";
import { Box, Rating, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { useRouter } from "next/router";
import { Container } from "@/components/mmcCard/CommonCard";
import {
  Blogscard,
  BlogsImgContainer,
  OnlineWorkWrapper
} from "@/styles/OnlineWork-styles";
import { CategoryTitle } from "@/styles/workOnline/trendingNews-styles";
import { NewsSocials } from "@/styles/workOnline/liveNews-styles";
import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
import AroundWeb from "@/components/workOnline/AroundWeb";
// TODO:creating interface for the data belo
interface GuideData {
  title: string;
  icon: string;
  link: string;
}

interface guideData {
  icon: string;
  author: string;
  time: string;
  text: string;
  image: string;
  link: string;
}
interface dataprops {
  link: string;
  name: string;
  description: string;
  categoriesIncluded: string[];
  photo: string;
}

const Guides = () => {
  const [value, setValue] = React.useState<number | null>(2);
  const router = useRouter();
  const guidesData = [
    {
      icon: "/guides/flash.png",
      link: "https://docs.google.com/document/d/1nPU1hgTmEWaDFIeUa_ajlCNMzOXiDA8GlsbYH68xtHk/edit?usp=sharing",
      title: "Transcription"
    },
    {
      icon: "/guides/profile.svg",
      link: "https://docs.google.com/document/d/1JkLlhkpDX31xNCbh45m21JlMRSfHxibE0apzSe4radU/edit?usp=sharing",
      title: "Translation"
    },
    {
      icon: "/guides/video.svg",
      link: "https://docs.google.com/document/d/1ZVR_5SdYj55axSqt5mWQ_AXLaDE2-8ZGHtMV-AntzvI/edit?usp=sharing",
      title: "Podcast"
    },
    {
      icon: "/guides/wallet.svg",
      link: "https://docs.google.com/document/d/1t6aZ4pHl0tI70LF5T6dGAi9lGLfokdPC3GIlU2Biv8g/edit?usp=sharing",
      title: "Online Writing"
    }
  ];

  const dataGuides: guideData[] = [
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "Remote Intern Jobs",
      time: "Online",
      text: "Get access to remote jobs instantly",
      link: "https://remoteinternjobs.com/",
      image:
        "https://images.pexels.com/photos/3961066/pexels-photo-3961066.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      icon: "https://cdn01.alison-static.net/courses/5327/alison_courseware_intro_5327.jpg",
      author: "AI jobs",
      time: "Online",
      text: "Jobs tailored to your skillset",
      link: "https://alison.com/course/how-to-make-money-podcasting-with-anchor",
      image:
        "https://cdn01.alison-static.net/courses/4982/alison_courseware_intro_4982.jpg"
    }
  ];

  const data: dataprops[] = [
    {
      link: "https://remoteinternjobs.com/",
      name: "Remote Intern Jobs",
      description: "Get access to remote jobs instantly",
      categoriesIncluded: ["Design", "Development", "Marketing"],
      photo:
        "https://images.pexels.com/photos/3961066/pexels-photo-3961066.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      link: "https://autoapply.jobs/",
      name: "Autoapply Jobs",
      description: "Land your dream job faster with AutoApply's AI.",
      categoriesIncluded: ["Design", "Development", "Sales"],
      photo:
        "https://images.pexels.com/photos/5629220/pexels-photo-5629220.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      link: "https://remote4me.com/",
      name: "Remote4me",
      description: "Discover a variety of remote positions",
      categoriesIncluded: [
        "Design",
        "Development",
        // "Marketing",
        // "Sales",
        "Support"
      ],
      photo:
        "https://images.pexels.com/photos/5702419/pexels-photo-5702419.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      link: "https://www.flexjobs.com/",
      name: "Flex Jobs",
      description: "Find vetted flexible, hybrid or work from home jobs",
      categoriesIncluded: [
        // "Administrative",
        "Marketing",
        // "Medical & Health",
        // "Customer Service",
        "Computer & IT"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1669627149039-dfb49daf1301?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8"
    },
    {
      link: "https://weworkremotely.com/",
      name: "We work remotely",
      description: "Elevate your remote career",
      categoriesIncluded: [
        "Programming",
        "Design",
        "Devops"
        // "Sysadmin",
        // "Management",
        // "Finance",
        // "Product"
      ],
      photo:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "http://jobspresso.co/",
      name: "Jobs presso",
      description:
        "Work remotely from anywhere and access Expertly curated remote jobs in tech, marketing & and more",
      categoriesIncluded: ["Tech", "Customer Support"],
      photo:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://www.dice.com/",
      name: "Dice.com",
      description: "Tech jobs you want at companies you admire",
      categoriesIncluded: ["Tech", "Management", "Law"],
      photo:
        "https://images.unsplash.com/photo-1713946598664-b753ed24f9a9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://remote.co/remote-jobs/",
      name: "Remote.co",
      description: "Find a remote job here to launch your work anywhere career",
      categoriesIncluded: [
        "Development",
        // "Customer Service",
        "Recruiter",
        "Design"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1681490153265-46afe92fc5c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://wellfound.com/jobs",
      name: "Wellfound jobs",
      description: "Find the job made for you.",
      categoriesIncluded: ["Products", "Design", "Marketing"],
      photo:
        "https://plus.unsplash.com/premium_photo-1681493666561-b4645194f4c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://www.lhh.com/us/en/hired/",
      name: "LHH",
      description: "LHH helps you to Find your dream job",
      categoriesIncluded: ["Tech", "Management", "Law"],
      photo:
        "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODZ8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://www.workingnomads.com/jobs",
      name: "Working Nomads",
      description: "Remote jobs for Digital Working Nomads.",
      categoriesIncluded: ["Management", "Design", "Content"],
      photo:
        "https://images.unsplash.com/photo-1617035969271-f26f29cf9d8f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODJ8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://theaijobboard.com/",
      name: "AI jobs",
      description: "Jobs tailored to your skillset",
      categoriesIncluded: [
        "Research",
        "Engineering",
        "AI"
        // "Digital Manager",
        // "Fullstack Dev",
        // "ML Engineer",
        // "Data Science"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1661608909211-ae15e0247ab1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODl8fHJlbW90ZSUyMGpvYnN8ZW58MHx8MHx8fDA%3D"
    },
    {
      link: "https://powertofly.com/",
      name: "Powertofly",
      description: "Land a job at a company committed to diversity & inclusion",
      categoriesIncluded: [
        "Data",
        "Design",
        "Sales",
        // "Project Management",
        "Events"
        // "Marketing",
        // "Software Engineering"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1682090255456-3c7057388161?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA5fHxyZW1vdGUlMjBqb2JzfGVufDB8fDB8fHww"
    },
    {
      link: "https://justremote.co/remote-jobs",
      name: "Just remote",
      description: "Jobs that fit your life",
      categoriesIncluded: [
        "Design",
        "Editing",
        // "Marketing",
        "SEO"
        // "Social Media Manager",
        // "Online Writing",
        // "Developer",
        // "Customer Service"
      ],
      photo:
        "https://images.unsplash.com/photo-1520375300877-3500f50d069e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM4fHxyZW1vdGUlMjBqb2JzfGVufDB8fDB8fHww"
    },
    {
      link: "https://remotive.com/",
      name: "Remotive",
      description: "Fully vetted remote job opportunities",
      categoriesIncluded: [
        // "Software Development",
        // "Design",
        // "Project Management",
        "DevOps",
        "Writing",
        "Finance",
        "Marketing"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1681494058921-3801569d7a92?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQxfHxyZW1vdGUlMjBqb2JzfGVufDB8fDB8fHww"
    },
    {
      link: "https://remotewoman.com/",
      name: "Remote woman",
      description: "The best female friendly remote jobs",
      categoriesIncluded: [
        // "Marketing",
        // "Developer",
        // "Design",
        "Product",
        "Sales",
        "Support"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1682145733761-3377894191d6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTg1fHxyZW1vdGUlMjBqb2JzfGVufDB8fDB8fHww"
    },
    {
      link: "https://remoteok.com/",
      name: "Remote Ok",
      description: "The no 1 remote job board",
      categoriesIncluded: [
        "Engineer",
        "Developer",
        "Operations",
        // "Writing",
        // "Finance"
      ],
      photo:
        "https://plus.unsplash.com/premium_photo-1663039980809-1eed880ca36e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjAxfHxyZW1vdGUlMjBqb2JzfGVufDB8fDB8fHww"
    },
    {
      link: "https://www.toptal.com/",
      name: "Toptal",
      description: "Community of Experts",
      categoriesIncluded: [
        "Developers",
        "Designers",
        "Finance",
        // "Project Management",
        // "Marketing"
      ],
      photo:
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8b25saW5lJTIwd29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D"
    }
  ];

  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper>
          <span className="header">Explore Guides</span>
          <GuidesContentContainer>
            {/* mapping guides data */}
            {guidesData.map((guide: GuideData, index: number) => (
              <GuidesCard
                key={index}
                onClick={() => {
                  window.open(guide.link, "_blank", "noopener,noreferrer");
                }}
              >
                <GuideImageContainer>
                  <img src={guide.icon} alt={guide.title} />
                </GuideImageContainer>
                <span className="title">{guide.title}</span>
              </GuidesCard>
            ))}
          </GuidesContentContainer>

          <Box
            sx={{
              width: "100%",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: "400",
              textAlign: "flex-start"
            }}
          >
            Most Viewed
          </Box>

          <OnlineWorkWrapper>
            <Container>
              {dataGuides.slice(0, 2).map((guides, index) => (
                <Blogscard
                  key={index}
                  onClick={() => {
                    window.open(guides.link, "_blank", "noopener,noreferrer");
                  }}
                >
                  <BlogsImgContainer bgImage={guides.image} />
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "12px 0 0 0"
                    }}
                  >
                    <CategoryTitle>
                      <Image
                        src={guides.icon}
                        height={15}
                        width={15}
                        alt="moreIcon"
                        style={{ borderRadius: "50%" }}
                      />
                      <Box>
                        <span className="title">
                          {guides.author.slice(0, 10) +
                            (guides.author.length > 10 ? "..." : "")}
                          &#8226;
                          {guides.time}
                        </span>
                      </Box>
                    </CategoryTitle>
                    <span className="text">
                      {guides.text.slice(0, 40) +
                        (guides.text.length > 40 ? "..." : "")}
                    </span>
                    <NewsSocials sx={{ marginTop: "5px" }}>
                      <SocialMediaFeed
                        initialLikeCount={1}
                        initialShareCount={2}
                        iconSize={12}
                        fontSize={10}
                        fontFamily="Arial"
                      />
                    </NewsSocials>
                  </Box>
                </Blogscard>
              ))}
            </Container>
          </OnlineWorkWrapper>
          <AroundWeb />

          {/* <GuideCardContainer>
            <Image
              src="/guides/person.png"
              alt="Transcription"
              width={120}
              height={130}
            />
            <GuidesColumn>
              <GuidesFlex>
                <span className="mark">Mak M</span>
                <BookmarkBorderIcon
                  sx={{ color: "#FFFFFF", cursor: "pointer" }}
                />
              </GuidesFlex>
              <span className="seo">SE0 Basics</span>
              <GuidesFlex>
                <span className="connie">Robertson Connie</span>
                <span className="time">1.5 hours</span>
              </GuidesFlex>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end"
                }}
              >
                <GuidesButton>
                  <Box
                    className="text"
                    onClick={() => {
                      router.push("/workOnline/singleGuide");
                    }}
                  >
                    View Profile
                  </Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </Box>
            </GuidesColumn>
          </GuideCardContainer> */}
          {data.map((data, index) => (
            <GuidesSingleCard key={index}>
              <CardImg>
                <Image
                  src={data.photo}
                  alt="Transcription"
                  width={330}
                  height={130}
                />
              </CardImg>
              <GuidesFlex>
                <span className="title">{data.name}</span>
                <span className="jobstxt">+520 jobs</span>
              </GuidesFlex>
              <span className="content">{data.description}</span>
              <GuidesFlex sx={{ marginTop: "15px" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "6px" }}
                  >
                    {data.categoriesIncluded.map(
                      (category: string, catIndex: number) => (
                        <GuidesSButton key={catIndex}>{category}</GuidesSButton>
                      )
                    )}
                    {/* <GuidesSButton>Marketing</GuidesSButton> */}
                  </Box>
                </Box>

                <GuidesButton
                  sx={{ padding: "6px" }}
                  onClick={() => {
                    window.open(data.link, "_blank", "noopener,noreferrer");
                  }}
                >
                  <Box className="text">Get Started</Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </GuidesFlex>
            </GuidesSingleCard>
          ))}

          {/* <GuidesSingleCard>
            <CardImg>
              <Image
                src="/guides/imgcard.png"
                alt="Transcription"
                width={330}
                height={130}
              />
            </CardImg>
            <span className="title">Online Writing</span>
            <span className="content">
              Learn from experts how to undertake research and create compelling
              content online and get paid
            </span>
            <GuidesFlex sx={{ marginTop: "15px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <Rating
                  name="simple-controlled"
                  value={value}
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                />
                <Typography component="legend" color={"#52565C"}>
                  (16)
                </Typography>
              </Box>

              <GuidesButton>
                <Box className="text">View Guide</Box>
                <Image
                  src="/guides/Arrowupright.svg"
                  alt="buttton txt"
                  width={14}
                  height={14}
                />
              </GuidesButton>
            </GuidesFlex>
          </GuidesSingleCard> */}
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Guides;
