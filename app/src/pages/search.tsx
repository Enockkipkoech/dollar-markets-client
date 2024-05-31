import React from "react";
import SearchInput from "@/components/searchInput";
import FeedCard from "@/components/feedCard";

const data = [
  { id: 1, name: "Web Development", category: "Software Dev" },
  { id: 2, name: "Graphic Design", category: "Design" },
  {
    id: 3,
    name: "Digital Marketing Strategies",
    category: "Digital Marketing"
  },
  { id: 4, name: "React Crash Course", category: "Software Dev" },
  { id: 5, name: "Logo Design Tips", category: "Design" },
  { id: 6, name: "SEO Basics", category: "Digital Marketing" }
];
const Data = [
  {
    id: 1,
    category: "Software Dev",
    backgroundImage: "/grl.png",
    mainText: "LSM MENTORS",
    meetupText: "Meetup",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending"
  },
  {
    id: 2,
    category: "Software Dev",
    backgroundImage: "/grl.png",
    mainText: "LSM MENTORS",
    meetupText: "Meetup",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending"
  },
  {
    id: 3,
    category: "Software Dev",
    backgroundImage: "/grl.png",
    mainText: "LSM MENTORS",
    meetupText: "Meetup",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending"
  },
  {
    id: 4,
    category: "Software Dev",
    backgroundImage: "/grl.png",
    mainText: "LSM MENTORS",
    meetupText: "Meetup",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending"
  },
  {
    id: 5,
    category: "Bootcamps",
    backgroundImage: "/cod.png",
    mainText: "GDE Flutter",
    meetupText: "Bootcamp",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending",
    icon: "/google.png"
  },
  {
    id: 6,
    category: "Bootcamps",
    backgroundImage: "/bry.png",
    mainText: "Binance P2P",
    meetupText: "Bootcamp",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending",
    icon: "/google.png"
  },
  {
    id: 7,
    category: "Bootcamps",
    backgroundImage: "/cod.png",
    mainText: "GDE Flutter",
    meetupText: "Bootcamp",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending",
    icon: "/google.png"
  },
  {
    id: 8,
    category: "Bootcamps",
    backgroundImage: "/bry.png",
    mainText: "Binance P2P",
    meetupText: "Bootcamp",
    image: "/people.png",
    attendance: 112,
    attendanceText: "Attending",
    icon: "/google.png"
  },
  {
    id: 9,
    category: "Communities",
    backgroundImage: "#E0533D",
    subscribers: 3.2,
    writers: "Writers",
    icon: "/people.png",
    members: "Members"
  },
  {
    id: 10,
    category: "Communities",
    backgroundImage: "#377CC8",
    subscribers: 3.2,
    writers: "Writers",
    icon: "/people.png",
    members: "Members"
  },
  {
    id: 11,
    category: "Communities",
    backgroundImage: "#E0533D",
    subscribers: 3.2,
    writers: "Writers",
    icon: "/people.png",
    members: "Members"
  },
  {
    id: 12,
    category: "Communities",
    backgroundImage: "#377CC8",
    subscribers: 3.2,
    writers: "Writers",
    icon: "/people.png",
    members: "Members"
  }
];
const Search = () => {
  return (
    <div>
      <SearchInput data={Data} />
      <FeedCard />
    </div>
  );
};

export default Search;
