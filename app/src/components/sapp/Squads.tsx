import React from "react";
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
  const router = useRouter();

  const handleSquadClick = (squadName: string) => {
    router.push({
      pathname: "/copytrading/singleSquad",
      query: { squad: squadName },
    });
  };

  return (
    <SquadsContainer>
      <SquadTitle>
        Squads <Image src="/Squad.svg" alt="" height={15} width={13} />{" "}
      </SquadTitle>
      <SquadCards>
        {squads.map((squad, index) => (
          <SquadCard
            key={index}
            onClick={() => handleSquadClick(squad.name)} 
          >
            <Box
              sx={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
              }}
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
                    fontFamily: "Montserrat",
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
                      fontFamily: "Montserrat",
                    }}
                  >
                    {squad.members} Members
                  </Typography>
                </Box>
              </Box>
            </Box>
            <BtnJoin sx={{ mr: "1rem"}}>Join</BtnJoin>
          </SquadCard>
        ))}
      </SquadCards>
    </SquadsContainer>
  );
};

export default Squads;
