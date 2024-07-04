import React, { useEffect, useState } from "react";
import {
  BtnJoin,
  SquadCard,
  SquadCards,
  SquadTitle,
  SquadsContainer,
} from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/router";

interface Squad {
  image: string;
  name: string;
  members: number;
  nameImage?: string;
}

const squads: Squad[] = [
  {
    image: "/Degens.jpg",
    name: "Satoshi Degens",
    members: 230,
  },
  {
    image: "/Wagmi.png",
    name: "WAGMI!",
    members: 180,
  },
  {
    image: "/Kingz.png",
    name: "Dollar Kingz",
    members: 150,
    nameImage: "/Kingz.svg",
  },
];

const Squads = () => {
  const [joinedSquads, setJoinedSquads] = useState<Record<string, boolean>>({});
  const router = useRouter();

  useEffect(() => {
    const savedStatuses = localStorage.getItem("joinedSquads");
    if (savedStatuses) {
      setJoinedSquads(JSON.parse(savedStatuses));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("joinedSquads", JSON.stringify(joinedSquads));
  }, [joinedSquads]);

  const handleSquadClick = (squadName: string) => {
    router.push({
      pathname: "/copytrading/singleSquad",
      query: {
        squad: squadName,
        status: joinedSquads[squadName] ? "Joined" : "Join",
      },
    });
  };

  const handleJoinClick = (e: React.MouseEvent, squadName: string) => {
    e.stopPropagation();
    setJoinedSquads((prev) => {
      const newStatus = !prev[squadName];
      return {
        ...prev,
        [squadName]: newStatus,
      };
    });
  };

  return (
    <SquadsContainer>
      <SquadTitle>
        Squads
        <picture>
          <source
            srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4aa/512.webp"
            type="image/webp"
          />
          <img
            src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4aa/512.gif"
            alt="💪"
            width="16"
            height="16"
          />
        </picture>
      </SquadTitle>
      <SquadCards>
        {squads.map((squad, index) => (
          <SquadCard key={index}>
            <Box
              sx={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={() => handleSquadClick(squad.name)}
            >
              <div
                style={{
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <Image src={squad.image} height={70} width={70} alt="" />
              </div>
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: "7px" }}
              >
                <Typography
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                     fontFamily: "DM Sans",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  {squad.name}
                  {squad.nameImage && (
                    <Image
                      src={squad.nameImage}
                      height={20}
                      width={20}
                      alt=""
                    />
                  )}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <Image src="/Group.svg" height={20} width={20} alt="" />
                  <Typography
                    sx={{
                      color: "#575B66",
                      fontSize: "12px",
                       fontFamily: "DM Sans",
                    }}
                  >
                    {squad.members} Members
                  </Typography>
                </Box>
              </Box>
            </Box>
            <BtnJoin
              sx={{ mr: "1rem" }}
              onClick={(e) => handleJoinClick(e, squad.name)}
            >
              {joinedSquads[squad.name] ? "Joined" : "Join"}
            </BtnJoin>
          </SquadCard>
        ))}
      </SquadCards>
    </SquadsContainer>
  );
};

export default Squads;
