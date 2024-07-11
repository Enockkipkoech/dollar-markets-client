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

interface ResourceProps {
  url: string;
  title: string;
  description: string;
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


const resourcesData: ResourceProps[] = [
    {
        url: "https://www.semantix.com/resources/blog/full-guide-how-to-transcribe",
        title: "Transcription",
        description: "How to transcribe audio to text",
        photo: "https://s3.eu-north-1.amazonaws.com/semantix-com/content-images/Blog-content/_articleHeroBelow/Transcription-1920x860.jpg"
    },
    {
        url: "https://www.transcriptioncertificationinstitute.org/blog/get-started-as-a-transcriptionist-guide-part-1",
        title: "Transcription",
        description: "How To Get Started As A Transcriptionist",
        photo: "https://www.transcriptioncertificationinstitute.org/blog/Uploads/FeaturedImage/How-to-Become-a-Transcriptionist-from-Home_840.png"
    },
    {
        url: "https://gotranscript.com/blog/how-to-write-a-transcript",
        title: "Transcription",
        description: "How to Write a Transcript",
        photo: "https://media.istockphoto.com/id/1155670293/photo/transcription-text-on-sticky-notes-with-office-desk-concept.jpg?b=1&s=612x612&w=0&k=20&c=tPtpHe7ub3m9puisxVrUyDrgDErC9LMoOe0Y-GeFz6g="
    },
    {
        url: "https://riverside.fm/blog/how-to-start-a-podcast",
        title: "Podcast",
        description: "Learn how to Start a Podcast",
        photo: "https://cdn.prod.website-files.com/5fac161927bf86485ba43fd0/6470607db5ddc9c102ef4a14_How-to-Start-a-Podcast-(1)-p-500.jpeg"
    },
    {
        url: "https://www.bluehost.com/blog/how-to-start-a-podcast/?utm_campaign=dsa_blog_PPC&utm_source=googleads&utm_medium=genericsearch&utm_affiliate=bluehost_PPC&irpid=101&clickid=P61C101S570N0B5578A2D4499E0000V104&channelid=P61C101S570N0B5578A2D4499E0000V104&gad_source=1&gclid=Cj0KCQjwhb60BhClARIsABGGtw-_alohM6JkgJj_M7TsztXoPk94cBDBR8KIuQ63pBR4KTHYRx0_4dYaAigaEALw_wcB&gclsrc=aw.ds",
        title: "Podcast",
        description: "Steps To Starting A Podcast in 2024",
        photo: "https://www.bluehost.com/blog/wp-content/smush-webp/2023/06/How-To-Start-a-Podcast-A-Complete-Guide-1024x576.png.webp"
    },
    {
        url: "https://www.buzzsprout.com/blog/how-to-start-a-podcast?gad_source=1&gclid=Cj0KCQjwhb60BhClARIsABGGtw_9AQ1KHwE7RgaHcrj7qCGWv_glsrva9On3iEgoo_Y8LDmgMV1i3pgaAvxuEALw_wcB",
        title: "Podcast",
        description: "Launching a podcast",
        photo: "https://images.prismic.io/buzzsprout%2F289c3fc3-68eb-4cf8-bf0d-25d5fa195415_podcast-sponsors.png?auto=compress,format"
    },
    {
        url: "https://www.wix.com/blog/how-to-start-a-podcast?utm_source=google&utm_medium=cpc&utm_campaign=21355409421%5E161138661817%5Esearch%20-%20dsa&experiment_id=%5E%5E701645202202%5E&gad_source=1&gclid=Cj0KCQjwhb60BhClARIsABGGtw9ycuUfb0PZKx-HW92yhOyCnqhQ0wIj3PMnK4izdHpQcPMiJYI9UdQaAhKfEALw_wcB",
        title: "Podcast",
        description: "Everything you need to know to succeed",
        photo: "https://static.wixstatic.com/media/c7e19c_15ac0c1bc5784ddc8249ca31bb301eff~mv2.jpg/v1/fill/w_740,h_423,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/c7e19c_15ac0c1bc5784ddc8249ca31bb301eff~mv2.jpg"
    },
    {
        url: "https://elnacain.com/blog/make-a-living-writing/",
        title: "Online Writing",
        description: "How to Make a Living As an Online Writer",
        photo: "https://elnacain.com/wp-content/uploads/2018/06/living-as-online-writer-1024x683.jpg"
    },
    {
        url: "https://www.linkedin.com/pulse/online-article-writing-101-glassroot-beginners-guide-tali-victory/",
        title: "Online Writing",
        description: "Online Article Writing 101",
        photo: "https://media.licdn.com/dms/image/C4D12AQHvuRFtIdKlDg/article-cover_image-shrink_720_1280/0/1594726273732?e=1726099200&v=beta&t=KF3verErwqgzulLKHGtguNpr4AHGaJ2CeOjOvkD2stU"
    },
    {
        url: "https://intasend.com/online-businesses/proven-strategies-for-making-money-with-online-writing-jobs/",
        title: "Online Writing",
        description: "10 Proven Strategies for Making Money with Online Writing Jobs",
        photo: "https://website-assets.intasend.com/images/online-writi.2e16d0ba.fill-700x500.format-webp-lossless.webp"
    },
    {
        url: "https://www.indeed.com/career-advice/career-development/how-to-become-a-translator",
        title: "Translation",
        description: "How To Become a Translator(Steps, Duties and Salary)",
        photo: "https://images.ctfassets.net/pdf29us7flmy/15oQ2JIYhydw5FFX89zhis/70dfc967bfe63b4ff37691963149d7fa/5.svg?w=720&q=100&fm=avif"
    },
    {
        url: "https://bookmachine.org/2017/01/05/10-translating-tips-for-beginners/",
        title: "Translation",
        description: "10 translating tips for beginners",
        photo: "https://images.pexels.com/photos/7014337/pexels-photo-7014337.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        url: "https://www.africanstorybook.org/documents/home/Translation.pdf",
        title: "Translation",
        description: "Translation Guide",
        photo: "https://images.pexels.com/photos/4134791/pexels-photo-4134791.jpeg?auto=compress&cs=tinysrgb&w=600"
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
              {resourcesData.map((guides, index) => (
                <Blogscard
                  key={index}
                  onClick={() => {
                    window.open(guides.url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <BlogsImgContainer bgImage={guides.photo} />
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "12px 0 0 0"
                    }}
                  >
                    <CategoryTitle>
                    
                      <Box>
                        <span className="rtitle">
                          {guides.title}
                       
                        </span>
                      </Box>
                    </CategoryTitle>
                    <span className="desc">
                      {guides.description.slice(0, 40) +
                        (guides.description.length > 40 ? "..." : "")}
                    </span>
                    {/* <NewsSocials sx={{ marginTop: "5px" }}>
                      <SocialMediaFeed
                        initialLikeCount={1}
                        initialShareCount={2}
                        iconSize={12}
                        fontSize={10}
                        fontFamily="Arial"
                      />
                    </NewsSocials> */}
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
